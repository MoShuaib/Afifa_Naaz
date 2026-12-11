'use client'

import Link from 'next/link'
import { ArrowUpRight, ClipboardList, HeartHandshake, MessageCircle, PhoneCall } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Reach out on WhatsApp',
    description: 'Share your health history, daily routine, and what you hope to feel — no pressure, just a warm hello.',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: '1:1 Assessment Call',
    description: 'A personal consultation to understand your body, lab markers, food culture, and lifestyle in depth.',
    icon: PhoneCall,
  },
  {
    number: '03',
    title: 'Your Tailored Plan',
    description: 'Receive a realistic, science-backed nutrition guide built around your preferences — never a generic template.',
    icon: ClipboardList,
  },
  {
    number: '04',
    title: 'Ongoing Guidance',
    description: 'Regular check-ins and continuous WhatsApp support so we can fine-tune your plan as your life evolves.',
    icon: HeartHandshake,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-foreground py-24 text-background lg:py-32"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-6 bg-accent/60" />
            How it works
            <span className="h-px w-6 bg-accent/60" />
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-[1.08] sm:text-5xl">
            A calm, guided path <em className="text-accent">from day one.</em>
          </h2>
          <p className="mt-4 text-sm leading-7 text-background/65 sm:text-base">
            Simple steps designed to take the guesswork out of eating well.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-background/15 via-accent/50 to-background/15 lg:block"
          />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative flex flex-col items-start rounded-3xl border border-background/10 bg-background/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-background/[0.06] lg:border-0 lg:bg-transparent lg:p-0 lg:hover:translate-y-0 lg:hover:bg-transparent"
                >
                  {/* Step circle + subtle icon pill */}
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="flex size-14 items-center justify-center rounded-full border border-background/25 bg-foreground font-serif text-base text-background shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                      {step.number}
                    </div>
                    <span className="flex size-8 items-center justify-center rounded-full border border-background/10 bg-background/[0.06] text-accent transition-colors group-hover:border-accent/30">
                      <Icon className="size-3.5" />
                    </span>
                  </div>

                  {/* Step text */}
                  <h3 className="mt-7 font-serif text-xl leading-snug text-background transition-colors group-hover:text-accent">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-background/65">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4 border-t border-background/10 pt-10">
          <button
            onClick={() => { window.location.href = '/api/whatsapp' }}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
          >
            Start Step 01 on WhatsApp
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-background/20 px-6 py-3 text-sm font-semibold text-background/85 transition-colors hover:border-background/45 hover:text-background"
          >
            Or send an enquiry
          </Link>
        </div>
      </div>
    </section>
  )
}
