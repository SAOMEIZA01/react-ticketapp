import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-inner container">
        <div className="hero-content">
          <h1 id="hero-heading">TicketApp — Manage support tickets simply</h1>
          <p className="lead">Create, track, and resolve tickets — consistent UI across platforms. Built for HNG Stage 2.</p>

          <div className="hero-cta">
            <Link to="/auth/login" className="btn btn-primary brand-link">Login</Link>
            <Link to="/auth/signup" className="btn btn-secondary brand-link">Get Started</Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden>
          {/* Decorative circles & hero SVG can be referenced from /public/assets */}
          <div className="decor-circle circle-1" />
          <div className="decor-circle circle-2" />
          <svg className="hero-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0,30 C360,80 1080,0 1440,30 L1440 100 L0 100 Z" fill="var(--primary)" opacity="0.08" />
          </svg>
        </div>
      </div>
    </section>
  )
}
