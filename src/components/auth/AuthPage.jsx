import React, { useEffect, useState } from 'react'
import { getSupabase, portalFor } from '../../auth/supabase'
import Button from '../ui/Button'
import Logo from '../ui/Logo'
import PasswordField, { fieldClass, isStrongPassword } from './PasswordField'

const pages = {
  '/login': ['Log in', 'Access your OptiPhys account.', 'Log in'],
  '/signup': ['Verify your email', 'Enter your email address to start creating your OptiPhys account.', 'Send verification link'],
  '/forgot-password': ['Forgot your password?', 'Enter your email to request a password reset link.', 'Send reset link'],
  '/reset-password': ['Reset your password', 'Choose a new password for your account.', 'Update password'],
  '/auth/confirm': ['Create your password', 'Your email is verified. Choose a password to finish signing up.', 'Create password'],
  '/app': ['Customer account', 'You are signed in to your OptiPhys customer account.'],
  '/admin': ['Admin account', 'You are signed in as an OptiPhys administrator.'],
}

const linkClass = 'font-semibold text-ink underline underline-offset-4'
const redirectUrl = (path) => new URL(path, window.location.origin).href

export default function AuthPage({ path }) {
  const [title, description, action] = pages[path]
  const signup = path === '/signup'
  const reset = path === '/reset-password'
  const forgot = path === '/forgot-password'
  const confirm = path === '/auth/confirm'
  const portal = path === '/app' || path === '/admin'
  const newPassword = confirm || reset

  const [client, setClient] = useState(null)
  const [setup, setSetup] = useState('loading')
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const [recovery, setRecovery] = useState('checking')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [confirmationToken] = useState(() => {
    if (!confirm) return null
    const fragment = new URLSearchParams(window.location.hash.slice(1))
    return fragment.get('type') === 'signup' ? fragment.get('access_token') : null
  })

  useEffect(() => {
    document.title = `${title} | OptiPhys`

    let supabase
    try {
      supabase = getSupabase()
    } catch {
      setSetup('unavailable')
      return
    }
    if (!supabase) {
      setSetup('unavailable')
      return
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (reset && event === 'PASSWORD_RECOVERY' && session) setRecovery('ready')
      if (reset && event === 'INITIAL_SESSION') {
        setRecovery((current) => current === 'ready' ? current : 'invalid')
      }
      if (event === 'SIGNED_OUT') {
        setUser(null)
        if (reset) setRecovery('invalid')
      }
    })
    setClient(supabase)
    setSetup('ready')
    return () => subscription.unsubscribe()
  }, [reset, title])

  useEffect(() => {
    if (!client || (!portal && !confirm)) return
    let active = true
    async function checkAccount() {
      try {
        if (confirm) {
          if (!confirmationToken) return
          const { data: { session } } = await client.auth.getSession()
          if (session?.access_token !== confirmationToken) return
        }
        const { data, error: authError } = await client.auth.getUser(confirm ? confirmationToken : undefined)
        if (!active) return
        const account = authError ? null : data.user
        if (portal && account && portalFor(account) !== path) {
          window.location.replace(portalFor(account))
          return
        }
        setUser(confirm && !account?.email_confirmed_at ? null : account)
      } catch {
        if (active) setError('Could not check your account. Please reload and try again.')
      } finally {
        if (active) setChecking(false)
      }
    }
    checkAccount()
    return () => { active = false }
  }, [client, confirm, confirmationToken, path, portal])

  async function submit(event) {
    event.preventDefault()
    if (!client || busy || (reset && recovery !== 'ready') || (confirm && !user)) return
    setError('')
    if (newPassword && !isStrongPassword(password)) {
      setError('Your password must meet all five requirements.')
      return
    }
    setBusy(true)
    try {
      const address = email.trim()
      if (signup) {
        // Supabase requires a password for signup. The user chooses their password
        // after verification, so the initial credential is random and never shown.
        const { data, error: authError } = await client.auth.signUp({
          email: address,
          password: `Aa1!${crypto.randomUUID()}`,
          options: { emailRedirectTo: redirectUrl('/auth/confirm') },
        })
        if (authError && authError.code !== 'user_already_exists') throw authError
        if (data?.session) {
          await client.auth.signOut({ scope: 'local' })
          setError('Email verification is disabled in Supabase. Contact the site administrator.')
          return
        }
        setNotice('If this address can be used to sign up, you’ll receive a verification link. Already have an account? Log in or reset your password.')
      } else if (forgot) {
        const { error: authError } = await client.auth.resetPasswordForEmail(address, {
          redirectTo: redirectUrl('/reset-password'),
        })
        if (authError) throw authError
        setNotice('If an account exists for that email, Supabase will send a password reset link.')
      } else if (confirm || reset) {
        if (confirm) {
          const { data: { session } } = await client.auth.getSession()
          if (session?.user.id !== user.id) {
            setUser(null)
            setError('Your verification session ended. Request a password reset to finish setting up your account.')
            return
          }
        }
        const { data, error: authError } = await client.auth.updateUser({ password })
        if (authError) throw authError
        if (confirm) {
          window.location.replace(portalFor(data.user))
          return
        }
        const { error: signOutError } = await client.auth.signOut()
        setNotice(signOutError
          ? 'Password updated. Your current session is still active.'
          : 'Password updated. You can log in with your new password.')
      } else {
        const { data, error: authError } = await client.auth.signInWithPassword({ email: address, password })
        if (authError) throw authError
        window.location.assign(portalFor(data.user))
      }
      setPassword('')
    } catch (authError) {
      setError(authError.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    setBusy(true)
    setError('')
    try {
      const { error: authError } = await client.auth.signOut({ scope: 'local' })
      if (authError) throw authError
      window.location.assign('/login')
    } catch {
      setError('Could not sign out. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto grid min-h-screen max-w-lg content-center gap-5 px-5 py-12">
      <a href="/" aria-label="OptiPhys home" className="justify-self-center"><Logo size={52} /></a>
      <section className="glass-strong rounded-[2rem] p-6 sm:p-9">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {(!confirm || user) && <p className="mt-2 text-sm leading-6 text-ink-2">{description}</p>}

        {setup === 'loading' && <p role="status" className="mt-5 text-sm">Loading account access…</p>}
        {setup === 'unavailable' && (
          <p role="status" className="mt-5 rounded-xl bg-paper p-3 text-sm text-ink-2">Account access is unavailable until Supabase is configured.</p>
        )}
        {error && <p role="alert" className="mt-5 rounded-xl bg-danger-soft p-3 text-sm text-danger">{error}</p>}
        {notice && (
          <div className="mt-5 space-y-3">
            <p role="status" className="rounded-xl bg-paper p-3 text-sm text-ink-2">{notice}</p>
            <a className={linkClass} href="/login">Go to login</a>
          </div>
        )}

        {portal && setup === 'ready' && (
          <div className="mt-5 space-y-4 text-sm">
            {checking ? <p role="status">Checking account access…</p> : user ? (
              <>
                <p className="break-all text-ink-2">{user.email}</p>
                <Button variant="secondary" disabled={busy} onClick={signOut}>Log out</Button>
              </>
            ) : (
              <>
                <p className="text-ink-2">Log in to access your account.</p>
                <Button href="/login">Log in</Button>
              </>
            )}
          </div>
        )}

        {confirm && setup === 'ready' && (
          checking ? <p role="status" className="mt-5 text-sm">Checking your verification link…</p> : !user && (
            <div className="mt-5 space-y-3 text-sm">
              <p className="text-ink-2">This verification link is missing, expired, or already used.</p>
              <a href="/signup" className={`${linkClass} block`}>Back to signup</a>
              <a href="/forgot-password" className={`${linkClass} block`}>Reset a verified account’s password</a>
            </div>
          )
        )}

        {reset && !notice && setup === 'ready' && recovery !== 'ready' && (
          <p className="mt-5 text-sm text-ink-2" role="status">
            {recovery === 'checking' ? 'Checking your reset link…' : (
              <>This reset link is missing or expired. <a href="/forgot-password" className={linkClass}>Request a new link</a>.</>
            )}
          </p>
        )}

        {action && !notice && (!reset || recovery === 'ready') && (!confirm || user) && (
          <form method="post" className="mt-6 space-y-5" onSubmit={submit}>
            {!newPassword && (
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="email">Email address</label>
                <input
                  className={fieldClass}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            )}
            {!signup && !forgot && <PasswordField value={password} onChange={setPassword} newPassword={newPassword} />}
            {path === '/login' && (
              <div className="flex items-center justify-between gap-3 text-sm">
                <a href="/forgot-password" className={linkClass}>Forgot password?</a>
                <a href="/signup" className={`${linkClass} text-right`}>Create an account</a>
              </div>
            )}
            <Button size="lg" type="submit" className="w-full" disabled={busy || setup !== 'ready'}>
              {busy ? 'Please wait…' : action}
            </Button>
          </form>
        )}

        {(signup || forgot) && !notice && (
          <a href="/login" className={`${linkClass} mt-6 inline-block text-sm`}>Back to login</a>
        )}
      </section>
    </main>
  )
}
