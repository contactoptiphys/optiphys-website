import React, { useEffect, useRef } from 'react'

/**
 * Scroll-driven lead-pipeline background (canvas 2D, no libraries).
 *
 * Story, left → right, panned by page scroll:
 *   01 Social media inbound leads → 02 OptiPhys AI agent → 03 CRM tiers → 04 profit engine
 *
 * Smoothness:
 * - Reads window.scrollY inside its own requestAnimationFrame loop — no scroll
 *   listeners, no React state, no re-renders while scrolling.
 * - Camera easing and particle speed are time-based (dt), so motion is identical
 *   on 60 Hz and 120/144 Hz screens and doesn't jump after a tab switch.
 *
 * Theme: the canvas is transparent, so the site's paper background, blueprint grid
 * and amber glow (BackgroundEffects) show through. Neutrals and fonts use the site's
 * tokens; a paper wash on top keeps page text readable.
 */

// ── Site tokens (mirror tailwind.config.js) ───────────────────────────────────
const INK = '#17191e'
const INK_2 = '#4a4f59'
const INK_3 = '#7c828d'
const LINE = '#e2e0da'
const LINE_STRONG = '#cfccc4'
const PAPER = '#f6f5f2'
const SURFACE = '#ffffff'
const SANS = 'Archivo, ui-sans-serif, system-ui, sans-serif'
const MONO = '"IBM Plex Mono", ui-monospace, monospace'

// Canvas text is deliberately lighter than page text: the background's words are
// decoration, so they must never compete with the real content sitting on top.
const TEXT_1 = '#80858e'
const TEXT_2 = '#9a9ea6'
const TEXT_3 = '#b0b4ba'

// ── Accents from the original design ──────────────────────────────────────────
const GOLD = '#D97706'
const GOLD_LIGHT = '#F59E0B'
const EMERALD = '#059669'

const SOCIAL_SOURCES = [
  { name: 'LinkedIn', sub: 'B2B Outbound & InMail', color: EMERALD, badgeBg: '#ECFDF5' },
  { name: 'Meta', sub: 'Lead Ads & Business Suite', color: GOLD, badgeBg: '#FFFBEB' },
  { name: 'Instagram / Facebook', sub: 'Story Replies & DM Ads', color: EMERALD, badgeBg: '#ECFDF5' },
  { name: 'WhatsApp', sub: 'Direct Business Inbound', color: '#10B981', badgeBg: '#ECFDF5' },
  { name: 'X / Social', sub: 'Lead Form Webhooks', color: INK_2, badgeBg: PAPER },
]

const CRM_TIERS = [
  {
    title: 'High-Intent Enterprise',
    action: 'Instant Calendar Booking + AE Alert',
    score: 'Score 94 · $48k ARR',
    color: GOLD,
    border: GOLD_LIGHT,
    trackBg: '#FEF3C7',
  },
  {
    title: 'Qualified Mid-Market',
    action: 'CRM Deal Created + Tailored Follow-Up',
    score: 'Score 78 · $18k ARR',
    color: EMERALD,
    border: '#10B981',
    trackBg: '#D1FAE5',
  },
  {
    title: 'Automated Nurture Sequence',
    action: 'Lifecycle Sync + 14-Day Auto-Drip',
    score: 'Score 52 · Auto-Sync',
    color: INK_2,
    border: LINE_STRONG,
    trackBg: '#efeee9',
  },
]

const LEAD_LABELS = [
  'VP Sales · SaaS',
  'Founder · E-Com',
  'CMO · FinTech',
  'Ops Dir · Logistics',
  'Head of Growth',
  'Managing Partner',
  'Enterprise Buyer',
]

// ── World layout (static) ─────────────────────────────────────────────────────
const WORLD_HEIGHT = 900
const STAGE_X = [240, 820, 1380, 1930]
const SOCIAL_NODES = SOCIAL_SOURCES.map((src, i) => ({ ...src, x: 240, y: 186 + i * 132 }))
const AGENT = { x: 820, y: 450 }
const CRM_NODES = CRM_TIERS.map((tier, i) => ({ ...tier, x: 1380, y: 260 + i * 190 }))
const PROFIT = { x: 1930, y: 450 }
const MATRIX = [
  { x: AGENT.x - 36, y: AGENT.y - 26 },
  { x: AGENT.x + 36, y: AGENT.y - 26 },
  { x: AGENT.x, y: AGENT.y - 46 },
  { x: AGENT.x - 36, y: AGENT.y + 14 },
  { x: AGENT.x + 36, y: AGENT.y + 14 },
  { x: AGENT.x, y: AGENT.y - 6 },
]

// Bezier control points per segment
const seg0 = (s) => [
  { x: s.x + 115, y: s.y }, { x: s.x + 290, y: s.y },
  { x: AGENT.x - 260, y: AGENT.y }, { x: AGENT.x - 105, y: AGENT.y },
]
const seg1 = (c) => [
  { x: AGENT.x + 105, y: AGENT.y }, { x: AGENT.x + 250, y: AGENT.y },
  { x: c.x - 280, y: c.y }, { x: c.x - 155, y: c.y },
]
const seg2 = (c) => [
  { x: c.x + 155, y: c.y }, { x: c.x + 290, y: c.y },
  { x: PROFIT.x - 260, y: PROFIT.y }, { x: PROFIT.x - 115, y: PROFIT.y },
]
const SEG0 = SOCIAL_NODES.map(seg0)
const SEG1 = CRM_NODES.map(seg1)
const SEG2 = CRM_NODES.map(seg2)

// Camera easing: matches the original 0.085-per-frame lerp at 60 fps, but time-based
const EASE_PER_SECOND = 5.3

function cubicBezier(t, [p0, p1, p2, p3]) {
  const u = 1 - t
  const uu = u * u
  const tt = t * t
  return {
    x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
    y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y,
  }
}

function strokeBezier(ctx, [p0, p1, p2, p3]) {
  ctx.beginPath()
  ctx.moveTo(p0.x, p0.y)
  ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y)
  ctx.stroke()
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function readScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

function seedParticles() {
  const particles = []
  for (let i = 0; i < 40; i++) {
    const tier = i % 3
    particles.push({
      id: i,
      channelIndex: i % SOCIAL_SOURCES.length,
      t: Math.random(),
      segment: i % 3,
      tier,
      speed: 0.0045 + Math.random() * 0.0032,
      size: tier === 0 ? 5.5 : 4.5,
      value: tier === 0 ? 9500 : tier === 1 ? 4200 : 1100,
      label: LEAD_LABELS[i % LEAD_LABELS.length],
    })
  }
  return particles
}

export default function ScrollPipelineCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionQuery.matches
    const onMotionChange = () => { reducedMotion = motionQuery.matches }
    motionQuery.addEventListener('change', onMotionChange)

    const s = {
      smoothScroll: readScrollProgress(),
      particles: seedParticles(),
      profitTags: [],
      accumulatedRevenue: 142850,
      leadsProcessed: 1842,
      profitPulse: 0,
    }

    let width = window.innerWidth
    let height = window.innerHeight
    let rafId = 0
    let lastTime = 0
    let clock = 0 // animation time in ms; frozen when reduced motion is on

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const render = (now) => {
      // Frame delta in seconds, clamped so a background tab doesn't cause a jump
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60
      lastTime = now
      const frames = dt * 60 // 1.0 at 60 fps
      if (!reducedMotion) clock += dt * 1000
      const time = clock

      // ── Scroll → camera ────────────────────────────────────────────────────
      const target = readScrollProgress()
      if (reducedMotion) {
        s.smoothScroll = target
      } else {
        s.smoothScroll += (target - s.smoothScroll) * (1 - Math.exp(-EASE_PER_SECOND * dt))
      }
      const p = s.smoothScroll
      s.profitPulse = Math.max(0, s.profitPulse - 0.03 * frames)

      // Transparent canvas — the site background shows through
      ctx.clearRect(0, 0, width, height)

      const isCompact = width < 960
      const scaledP = p * 3
      const idx = Math.min(2, Math.floor(scaledP))
      const frac = scaledP - idx
      const smoothFrac = frac * frac * (3 - 2 * frac)
      const focusWorldX = STAGE_X[idx] + (STAGE_X[idx + 1] - STAGE_X[idx]) * smoothFrac

      const baseScale = isCompact
        ? Math.min(width / 680, height / 880)
        : Math.min(width / 1200, height / 840)
      const scale = Math.max(0.54, Math.min(1.15, baseScale))
      const camX = width * 0.5 - focusWorldX * scale
      const camY = height * 0.5 - WORLD_HEIGHT * 0.5 * scale

      // Soft wash behind the stage in focus
      const glowX = camX + focusWorldX * scale
      const glowY = camY + 450 * scale
      const glow = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, 440 * scale)
      glow.addColorStop(0, scaledP < 1.5 ? 'rgba(16, 185, 129, 0.06)' : 'rgba(245, 158, 11, 0.08)')
      glow.addColorStop(1, 'rgba(246, 245, 242, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.save()
      ctx.translate(camX, camY)
      ctx.scale(scale, scale)

      const emphasis = (stage) => Math.max(0.32, Math.min(1, 1.15 - Math.abs(scaledP - stage) * 0.55))
      const emp0 = emphasis(0)
      const emp1 = emphasis(1)
      const emp2 = emphasis(2)
      const emp3 = emphasis(3)

      // ── 1. Pipelines ───────────────────────────────────────────────────────
      const drawPipe = (pts, color, alpha, baseWidth, flowWidth, dash, speed) => {
        ctx.strokeStyle = LINE
        ctx.lineWidth = baseWidth
        strokeBezier(ctx, pts)
        ctx.strokeStyle = color
        ctx.globalAlpha = alpha
        ctx.lineWidth = flowWidth
        ctx.setLineDash(dash)
        ctx.lineDashOffset = -time * speed
        strokeBezier(ctx, pts)
        ctx.setLineDash([])
        ctx.globalAlpha = 1
      }
      SEG0.forEach((pts, i) => drawPipe(pts, SOCIAL_NODES[i].color, 0.3 + emp0 * 0.45, 2.5, 2, [7, 11], 0.04))
      SEG1.forEach((pts, i) => drawPipe(pts, CRM_NODES[i].color, 0.35 + Math.max(emp1, emp2) * 0.45, 2.5, 2.2, [8, 10], 0.045))
      SEG2.forEach((pts, i) =>
        drawPipe(
          pts,
          i === 0 ? GOLD : i === 1 ? EMERALD : INK_3,
          0.35 + Math.max(emp2, emp3) * 0.5,
          i === 0 ? 3 : 2.2,
          i === 0 ? 2.8 : 2,
          [8, 10],
          0.05,
        ),
      )

      // ── 2. Lead particles ──────────────────────────────────────────────────
      ctx.textAlign = 'center'
      ctx.textBaseline = 'alphabetic'
      s.particles.forEach((pt) => {
        if (!reducedMotion) pt.t += pt.speed * 1.2 * frames

        if (pt.t >= 1) {
          pt.t = 0
          if (pt.segment === 0) {
            pt.segment = 1
            const r = Math.random()
            pt.tier = r < 0.38 ? 0 : r < 0.78 ? 1 : 2
            pt.value = pt.tier === 0 ? 12400 : pt.tier === 1 ? 4600 : 950
          } else if (pt.segment === 1) {
            pt.segment = 2
          } else {
            pt.segment = 0
            pt.channelIndex = Math.floor(Math.random() * SOCIAL_SOURCES.length)
            s.accumulatedRevenue += pt.value
            s.leadsProcessed += 1
            s.profitPulse = 1
            if (s.profitTags.length < 7) {
              s.profitTags.push({
                x: PROFIT.x + (Math.random() * 90 - 45),
                y: PROFIT.y - 102,
                text: `+$${pt.value.toLocaleString()}`,
                alpha: 1,
              })
            }
          }
        }

        let pos
        let color
        if (pt.segment === 0) {
          pos = cubicBezier(pt.t, SEG0[pt.channelIndex])
          color = SOCIAL_NODES[pt.channelIndex].color
        } else if (pt.segment === 1) {
          pos = cubicBezier(pt.t, SEG1[pt.tier])
          color = CRM_NODES[pt.tier].color
        } else {
          pos = cubicBezier(pt.t, SEG2[pt.tier])
          color = pt.tier === 0 ? GOLD : EMERALD
        }

        ctx.fillStyle = color
        ctx.globalAlpha = 0.18
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, pt.size * 2.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, pt.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = SURFACE
        ctx.stroke()

        if (pt.id % 5 === 0 && pt.t > 0.2 && pt.t < 0.8) {
          ctx.font = `600 10.5px ${MONO}`
          ctx.fillStyle = TEXT_2
          const tag =
            pt.segment === 0
              ? pt.label
              : pt.segment === 1
                ? pt.tier === 0 ? 'HOT · 94%' : pt.tier === 1 ? 'QUALIFIED · 78%' : 'NURTURE'
                : `+$${pt.value.toLocaleString()}`
          ctx.fillText(tag, pos.x, pos.y - 13)
        }
      })

      // Shared white card with soft shadow + outline
      const card = (x, y, w, h, r, stroke, strokeWidth, shadow = 'rgba(23, 25, 30, 0.07)', blur = 18, offY = 6) => {
        ctx.save()
        ctx.shadowColor = shadow
        ctx.shadowBlur = blur
        ctx.shadowOffsetY = offY
        roundedRect(ctx, x, y, w, h, r)
        ctx.fillStyle = SURFACE
        ctx.fill()
        ctx.restore()
        roundedRect(ctx, x, y, w, h, r)
        ctx.lineWidth = strokeWidth
        ctx.strokeStyle = stroke
        ctx.stroke()
      }

      const stageLabel = (text, x, y, color) => {
        ctx.font = `600 12.5px ${MONO}`
        ctx.fillStyle = color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(text, x, y)
      }

      // ── 3. Stage 1: social sources ─────────────────────────────────────────
      ctx.save()
      ctx.globalAlpha = 0.45 + emp0 * 0.55
      stageLabel('01. SOCIAL MEDIA INBOUND LEADS', 240, 125, EMERALD)

      SOCIAL_NODES.forEach((n, i) => {
        const w = 236
        const h = 88
        const x = n.x - w / 2
        const y = n.y - h / 2
        card(x, y, w, h, 14, LINE, 1.5)

        roundedRect(ctx, x + 16, y + 22, 44, 44, 10)
        ctx.fillStyle = n.badgeBg
        ctx.fill()
        ctx.strokeStyle = n.color
        ctx.lineWidth = 1.2
        ctx.stroke()

        ctx.save()
        ctx.strokeStyle = n.color
        ctx.fillStyle = n.color
        ctx.lineWidth = 2
        const ix = x + 38
        const iy = y + 44
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        if (i === 0 || i === 1 || i === 4) {
          ctx.font = `700 ${i === 4 ? 16 : 17}px ${SANS}`
          ctx.fillText(i === 0 ? 'in' : i === 1 ? 'M' : 'X', ix, iy + 1)
        } else if (i === 2) {
          roundedRect(ctx, ix - 10, iy - 10, 20, 20, 5)
          ctx.stroke()
          ctx.beginPath()
          ctx.arc(ix, iy, 4.5, 0, Math.PI * 2)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(ix, iy - 1, 9.5, 0, Math.PI * 2)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(ix - 4, iy - 2)
          ctx.lineTo(ix + 4, iy + 3)
          ctx.stroke()
        }
        ctx.restore()

        ctx.textAlign = 'left'
        ctx.textBaseline = 'alphabetic'
        ctx.font = `700 15px ${SANS}`
        ctx.fillStyle = TEXT_1
        ctx.fillText(n.name, x + 74, y + 39)
        ctx.font = `400 11.5px ${SANS}`
        ctx.fillStyle = TEXT_3
        ctx.fillText(n.sub, x + 74, y + 59)

        ctx.beginPath()
        ctx.arc(x + w, n.y, 5, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.fill()
      })
      ctx.restore()

      // ── 4. Stage 2: AI agent ───────────────────────────────────────────────
      ctx.save()
      ctx.globalAlpha = 0.45 + emp1 * 0.55
      stageLabel('02. AI AGENT SEGREGATION CORE', AGENT.x, 180, GOLD)

      ctx.save()
      ctx.translate(AGENT.x, AGENT.y)
      ctx.rotate(time * 0.0005)
      ctx.beginPath()
      ctx.arc(0, 0, 124, 0, Math.PI * 2)
      ctx.strokeStyle = LINE_STRONG
      ctx.lineWidth = 1.5
      ctx.setLineDash([14, 10])
      ctx.stroke()
      ctx.rotate(-time * 0.0012)
      ctx.beginPath()
      ctx.arc(0, 0, 98, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)'
      ctx.lineWidth = 2
      ctx.setLineDash([28, 18])
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      card(AGENT.x - 88, AGENT.y - 88, 176, 176, 28, EMERALD, 2, 'rgba(23, 25, 30, 0.09)', 24, 8)

      ctx.strokeStyle = LINE_STRONG
      ctx.lineWidth = 1.5
      for (let i = 0; i < MATRIX.length; i++) {
        for (let j = i + 1; j < MATRIX.length; j++) {
          ctx.beginPath()
          ctx.moveTo(MATRIX[i].x, MATRIX[i].y)
          ctx.lineTo(MATRIX[j].x, MATRIX[j].y)
          ctx.stroke()
        }
      }
      MATRIX.forEach((m, i) => {
        const pulse = Math.sin(time * 0.005 + i) * 1.5
        ctx.beginPath()
        ctx.arc(m.x, m.y, 4.8 + pulse * 0.4, 0, Math.PI * 2)
        ctx.fillStyle = i % 2 === 0 ? EMERALD : GOLD
        ctx.fill()
      })

      ctx.textAlign = 'center'
      ctx.font = `700 15.5px ${SANS}`
      ctx.fillStyle = TEXT_1
      ctx.fillText('OptiPhys AI agent', AGENT.x, AGENT.y + 46)
      ctx.font = `500 11px ${MONO}`
      ctx.fillStyle = TEXT_3
      ctx.fillText('Intent · Budget · Urgency', AGENT.x, AGENT.y + 66)

      roundedRect(ctx, AGENT.x - 102, AGENT.y + 140, 204, 34, 8)
      ctx.fillStyle = PAPER
      ctx.fill()
      ctx.strokeStyle = LINE
      ctx.lineWidth = 1.2
      ctx.stroke()
      ctx.font = `600 11px ${MONO}`
      ctx.fillStyle = TEXT_1
      ctx.fillText(`Segregated: ${s.leadsProcessed.toLocaleString()} leads`, AGENT.x, AGENT.y + 161)
      ctx.restore()

      // ── 5. Stage 3: CRM tiers ──────────────────────────────────────────────
      ctx.save()
      ctx.globalAlpha = 0.45 + emp2 * 0.55
      stageLabel('03. AUTOMATED CRM SYNC & FOLLOW-UP', 1380, 165, EMERALD)

      CRM_NODES.forEach((n, i) => {
        const w = 316
        const h = 116
        const x = n.x - w / 2
        const y = n.y - h / 2
        card(x, y, w, h, 16, n.border, 1.6)

        ctx.textAlign = 'left'
        ctx.font = `700 15px ${SANS}`
        ctx.fillStyle = TEXT_1
        ctx.fillText(n.title, x + 20, y + 30)

        ctx.font = `400 12.5px ${SANS}`
        ctx.fillStyle = TEXT_2
        ctx.fillText(n.action, x + 20, y + 51)

        ctx.font = `600 11px ${MONO}`
        ctx.fillStyle = n.color
        ctx.fillText(n.score, x + 20, y + 71)

        const bx = x + 20
        const by = y + 86
        const bw = w - 40
        roundedRect(ctx, bx, by, bw, 8, 4)
        ctx.fillStyle = n.trackBg
        ctx.fill()
        const fill =
          i === 0 ? 0.78 + Math.sin(time * 0.003) * 0.12
            : i === 1 ? 0.64 + Math.cos(time * 0.003) * 0.12
              : 0.48 + Math.sin(time * 0.002 + 1) * 0.1
        roundedRect(ctx, bx, by, bw * fill, 8, 4)
        ctx.fillStyle = n.color
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, n.y, 5, 0, Math.PI * 2)
        ctx.arc(x + w, n.y, 5, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.restore()

      // ── 6. Stage 4: profit engine ──────────────────────────────────────────
      ctx.save()
      ctx.globalAlpha = 0.45 + emp3 * 0.55
      stageLabel('04. AUTONOMOUS PROFIT & ROI ENGINE', PROFIT.x, 165, GOLD)

      const aura = ctx.createRadialGradient(PROFIT.x, PROFIT.y, 15, PROFIT.x, PROFIT.y, 180 + s.profitPulse * 35)
      aura.addColorStop(0, `rgba(245, 158, 11, ${0.18 + s.profitPulse * 0.15})`)
      aura.addColorStop(0.6, 'rgba(16, 185, 129, 0.08)')
      aura.addColorStop(1, 'rgba(246, 245, 242, 0)')
      ctx.fillStyle = aura
      ctx.beginPath()
      ctx.arc(PROFIT.x, PROFIT.y, 200, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.translate(PROFIT.x, PROFIT.y)
      ctx.rotate(time * 0.0006)
      ctx.beginPath()
      ctx.arc(0, 0, 128 + s.profitPulse * 6, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)'
      ctx.lineWidth = 2
      ctx.setLineDash([18, 12])
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      card(PROFIT.x - 118, PROFIT.y - 122, 236, 244, 28, GOLD_LIGHT, 2.2, 'rgba(217, 119, 6, 0.14)', 28, 10)

      const barBase = PROFIT.y + 22
      ;[26, 42, 60, 84].forEach((bh, i) => {
        const h = bh + Math.sin(time * 0.004 + i) * 5 + s.profitPulse * 8
        roundedRect(ctx, PROFIT.x - 54 + i * 30, barBase - h, 18, h, 4)
        ctx.fillStyle = i === 3 ? EMERALD : '#FDE68A'
        ctx.fill()
      })

      ctx.beginPath()
      ctx.arc(PROFIT.x, PROFIT.y - 36, 36, 0, Math.PI * 2)
      ctx.fillStyle = '#FFFBEB'
      ctx.fill()
      ctx.lineWidth = 2
      ctx.strokeStyle = GOLD
      ctx.stroke()

      ctx.font = `700 34px ${SANS}`
      ctx.fillStyle = GOLD
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('$', PROFIT.x, PROFIT.y - 34)

      ctx.beginPath()
      ctx.moveTo(PROFIT.x - 56, PROFIT.y + 10)
      ctx.quadraticCurveTo(PROFIT.x - 10, PROFIT.y + 4, PROFIT.x + 56, PROFIT.y - 52)
      ctx.strokeStyle = EMERALD
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(PROFIT.x + 56, PROFIT.y - 52)
      ctx.lineTo(PROFIT.x + 42, PROFIT.y - 50)
      ctx.moveTo(PROFIT.x + 56, PROFIT.y - 52)
      ctx.lineTo(PROFIT.x + 54, PROFIT.y - 38)
      ctx.stroke()

      ctx.textBaseline = 'alphabetic'
      ctx.font = `700 22px ${MONO}`
      ctx.fillStyle = TEXT_1
      ctx.fillText(`$${s.accumulatedRevenue.toLocaleString()}`, PROFIT.x, PROFIT.y + 62)
      ctx.font = `700 11.5px ${SANS}`
      ctx.fillStyle = EMERALD
      ctx.fillText('NET PIPELINE PROFIT', PROFIT.x, PROFIT.y + 86)

      for (let i = s.profitTags.length - 1; i >= 0; i--) {
        const tag = s.profitTags[i]
        tag.y -= 0.85 * frames
        tag.alpha -= 0.014 * frames
        if (tag.alpha <= 0) {
          s.profitTags.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = tag.alpha
        ctx.font = `700 14px ${MONO}`
        ctx.fillStyle = EMERALD
        ctx.textAlign = 'center'
        ctx.fillText(tag.text, tag.x, tag.y)
        ctx.restore()
      }

      ctx.restore()
      ctx.restore()

      // Calmer at the very top so the hero headline reads first; full strength
      // after ~60% of a screen of scrolling
      const intro = 1 - Math.min(1, window.scrollY / (height * 0.6))
      if (intro > 0) {
        ctx.fillStyle = `rgba(246, 245, 242, ${intro * 0.4})`
        ctx.fillRect(0, 0, width, height)
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Paper wash so page text stays readable over the animation */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,245,242,0.55)_0%,rgba(246,245,242,0.38)_50%,rgba(246,245,242,0.55)_100%)]" />
      {/* Extra wash on phones, where the cards sit right behind the text */}
      <div className="absolute inset-0 bg-paper/40 md:hidden" />
    </div>
  )
}
