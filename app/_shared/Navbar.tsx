import React from 'react'
import { Mail, User, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={"/"}>
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 via-purple-500 to-teal-500 text-white shadow-lg shadow-indigo-500/20">
              <span className="font-heading text-lg font-bold tracking-wider">G</span>
            </div>
            <div>
              <span className="font-heading text-xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
                GSTify
              </span>
              <span className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-1.5 py-0.5 rounded-sm">
                India
              </span>
            </div>
          </div>
        </Link>

        {/* Developer & Actions */}
        <div className="flex items-center space-x-4">
          {/* Developer Badge */}
          <div className="hidden md:flex items-center space-x-3 border-r border-border/60 pr-4">
            <div className="flex flex-col text-right">
              <span className="text-xs font-semibold text-foreground flex items-center justify-end gap-1">
                <User className="size-3 text-indigo-500" /> Piyush Kumar
              </span>
              <span className="text-[10px] text-muted-foreground flex items-center justify-end gap-1">
                <Mail className="size-2.5 text-muted-foreground" /> krvpiyush@gmail.com
              </span>
            </div>
          </div>

          {/* Action Button */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-linear-to-r from-teal-500 via-cyan-500 to-indigo-500 p-0.5 text-xs font-medium text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span className="flex items-center gap-1.5 rounded-[6px] bg-background px-3 py-1.5 text-foreground transition-all duration-200 group-hover:bg-transparent group-hover:text-white">
              <ShieldCheck className="size-3.5 text-teal-500 group-hover:text-white transition-colors" />
              Built for Digital Heroes
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar