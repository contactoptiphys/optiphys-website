import React, { useState } from 'react'
import Icon from '../ui/Icon'

const rules = [
  { label: '8 characters', matches: (value) => value.length >= 8 },
  { label: 'Uppercase', matches: (value) => /[A-Z]/.test(value) },
  { label: 'Lowercase', matches: (value) => /[a-z]/.test(value) },
  { label: 'Number', matches: (value) => /[0-9]/.test(value) },
  { label: 'Symbol', matches: (value) => /[^a-zA-Z0-9\s]/.test(value) },
]

export const isStrongPassword = (value) => rules.every(({ matches }) => matches(value))

export const fieldClass = 'h-12 w-full rounded-2xl border border-line-strong bg-white px-4 text-ink placeholder:text-ink-3'

export default function PasswordField({ value, onChange, newPassword }) {
  const [visible, setVisible] = useState(false)
  const score = rules.filter(({ matches }) => matches(value)).length
  const strength = !value ? 'Enter a password' : score === rules.length ? 'Strong' : score >= 3 ? 'Fair' : 'Weak'

  return (
    <div>
      <label className="mb-2 block text-sm font-medium" htmlFor="password">
        {newPassword ? 'New password' : 'Password'}
      </label>
      <div className="relative">
        <input
          className={`${fieldClass} pr-14`}
          id="password"
          name="password"
          type={visible ? 'text' : 'password'}
          autoComplete={newPassword ? 'new-password' : 'current-password'}
          aria-describedby={newPassword ? 'password-rules' : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
        />
        <button
          type="button"
          className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-xl text-ink-2 hover:bg-paper"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((show) => !show)}
        >
          <Icon name={visible ? 'visibility_off' : 'visibility'} size={20} />
        </button>
      </div>
      {newPassword && (
        <div id="password-rules" className="mt-3 space-y-2">
          <div className="flex justify-between gap-3 text-xs font-medium">
            <span>Password strength</span>
            <span aria-live="polite" className={score === rules.length ? 'text-green-800' : 'text-ink-2'}>{strength}</span>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {rules.map(({ label }, index) => (
              <span key={label} className={`h-1.5 flex-1 rounded-full ${score <= index ? 'bg-line' : score === rules.length ? 'bg-green-700' : 'bg-amber'}`} />
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-ink-2">
            {rules.map(({ label, matches }) => {
              const met = matches(value)
              return (
                <li key={label} className="inline-flex items-center gap-1">
                  <Icon name={met ? 'check_circle' : 'circle'} size={14} className={met ? 'text-green-800' : 'text-ink-3'} />
                  {label}<span className="sr-only">{met ? ' met' : ' required'}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
