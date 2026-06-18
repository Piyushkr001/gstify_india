import React from 'react'
import { Heart, Mail, User } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-border/40 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-border/40 pb-8">
          
          {/* Brand & Dev Info */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <span className="font-heading text-lg font-bold bg-linear-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
              GSTify India
            </span>
            <p className="text-xs text-muted-foreground text-center md:text-left">
              Fast, simple, and reliable Goods & Services Tax calculator. Simplify your finances.
            </p>
          </div>

          {/* Dev Credit Panel */}
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="flex items-center space-x-1.5 text-xs text-foreground font-semibold">
              <User className="size-3.5 text-indigo-500" />
              <span>Developed by Piyush Kumar</span>
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-muted-foreground">
              <Mail className="size-3.5 text-muted-foreground" />
              <a href="mailto:krvpiyush@gmail.com" className="hover:text-indigo-500 transition-colors">
                krvpiyush@gmail.com
              </a>
            </div>
          </div>

          {/* CTA Link Button */}
          <div className="flex justify-center md:justify-end">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-all duration-200 shadow-xs"
            >
              Built for Digital Heroes
            </a>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>© {currentYear} GSTify India. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Made with <Heart className="size-3 text-destructive fill-destructive" /> for Digital Heroes in India
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer