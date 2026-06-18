import React from 'react'
import { Sparkles, Mail, User } from 'lucide-react'

function Hero() {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 bg-linear-to-b from-indigo-50/20 via-background to-background dark:from-indigo-950/10">
      {/* Background blobs for premium decoration */}
      <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-linear-to-tr from-indigo-300/20 via-purple-300/10 to-teal-300/20 blur-3xl dark:from-indigo-900/10 dark:via-purple-900/5 dark:to-teal-900/10" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Feature Tag */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/50 bg-indigo-50/50 px-3 py-1 text-xs font-semibold text-indigo-700 backdrop-blur-xs transition-colors dark:border-indigo-800/40 dark:bg-indigo-950/30 dark:text-indigo-300">
          <Sparkles className="size-3 text-indigo-500 animate-pulse" />
          <span>GST Calculator Pro — Fiscal Year 2026-27</span>
        </div>

        {/* Heading */}
        <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground">
          Make GST Easy and{" "}
          <span className="block mt-2 sm:inline bg-linear-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
            Accurate in Seconds
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          The ultimate GST Calculator tailored specifically for Indian taxpayers, freelancers, and businesses. 
          Instantly split calculations between CGST and SGST with custom or predefined rates.
        </p>

        {/* Mobile Developer Info */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row md:hidden">
          <div className="flex items-center gap-1.5 text-sm text-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border/60">
            <User className="size-3.5 text-indigo-500" />
            <span className="font-semibold">Piyush Kumar</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border/60">
            <Mail className="size-3.5 text-muted-foreground" />
            <span>piyushthegreat2305@gmail.com</span>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#calculator-section"
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 hover:shadow-lg transition-all duration-200"
          >
            Calculate GST Now
          </a>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-6 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200"
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero