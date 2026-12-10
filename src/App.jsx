import React, { lazy, Suspense, useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ProblemSection from './components/sections/ProblemSection'
import AutomateSection from './components/sections/AutomateSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import SolutionsSection from './components/sections/SolutionsSection'
import ContactPage from './components/sections/ContactPage'
import BackgroundEffects from './components/effects/BackgroundEffects'
import WhatsAppButton from './components/ui/WhatsAppButton'
import RevealSection from './hooks/RevealSection.jsx'
import PrivacyPage from './components/sections/PrivacyPage'

const ScrollPipelineCanvas = lazy(() =>
  import('./components/three/ScrollPipelineCanvas')
)
const AuthPage = lazy(() => import('./components/auth/AuthPage'))
const authPaths = new Set([
  '/login', '/admin/login', '/signup', '/forgot-password',
  '/reset-password', '/auth/confirm', '/app', '/admin',
])

function LandingPage() {
  return (
    <>
      <Header />

      {/* Layer 4: Main Content (z-10) */}
      <main id="main-content" className="relative z-10" tabIndex={-1}>
        {/* Hero */}
        <HeroSection />

        {/* Problems */}
        <RevealSection id="problems">
          <ProblemSection />
        </RevealSection>

        {/* What We Automate — carousel */}
        <RevealSection id="what-we-automate">
          <AutomateSection />
        </RevealSection>

        {/* How It Works */}
        <RevealSection id="how-it-works">
          <HowItWorksSection />
        </RevealSection>

        {/* Solutions */}
        <RevealSection id="solutions">
          <SolutionsSection />
        </RevealSection>
      </main>

      {/* Layer 5: Footer */}
      <Footer />
    </>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  const isContact = path === '/contact'
  const isPrivacy = path === '/privacy'
  const isAuth = authPaths.has(path)

  useEffect(() => {
    if (isContact) document.title = 'Contact | OptiPhys'
    if (isPrivacy) document.title = 'Privacy Policy | OptiPhys'
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' })
  }, [isContact, isPrivacy])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1100] focus:px-4 focus:py-2 focus:bg-ink focus:text-white focus:rounded-full"
      >
        Skip to main content
      </a>
      <BackgroundEffects />
      {!isPrivacy && !isAuth && (
        <Suspense fallback={null}>
          <ScrollPipelineCanvas />
        </Suspense>
      )}
      {isAuth ? (
        <Suspense fallback={<main id="main-content" className="mx-auto max-w-md p-8" role="status">Loading…</main>}>
          <AuthPage path={path} />
        </Suspense>
      ) : (
        <>
          {isContact ? <ContactPage /> : isPrivacy ? <PrivacyPage /> : <LandingPage />}
          <WhatsAppButton />
        </>
      )}
    </>
  )
}

export default App
