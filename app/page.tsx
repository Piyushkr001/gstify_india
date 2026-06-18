import React from 'react'
import Navbar from '@/app/_shared/Navbar'
import Hero from '@/app/_shared/Hero'
import Calculator from '@/app/_shared/Calculator'
import Footer from '@/app/_shared/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  BookOpen, 
  HelpCircle, 
  Layers, 
  ArrowRightLeft, 
  FileText,
  CheckCircle2
} from 'lucide-react'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-indigo-500/20">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Calculator Section */}
      <main className="flex-1 container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main interactive Calculator Widget */}
        <section className="scroll-mt-20">
          <Calculator />
        </section>

        {/* Educational / Explanation Section */}
        <section className="space-y-8 border-t border-border/40 pt-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Understanding Goods & Services Tax (GST)
            </h2>
            <p className="text-base text-muted-foreground">
              GST is a single, multi-stage, destination-based indirect tax that replaced many indirect taxes in India. Here is a breakdown of how it works.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: CGST & SGST */}
            <Card className="border-border/60 hover:border-indigo-500/20 hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <Layers className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold">CGST & SGST</CardTitle>
                  <CardDescription>Intra-State Transactions</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                When a transaction occurs within the same state (e.g., Maharashtra to Maharashtra), the GST amount is split equally into <strong>CGST (Central GST)</strong> collected by the Central Government and <strong>SGST (State GST)</strong> collected by the State Government.
              </CardContent>
            </Card>

            {/* Card 2: IGST */}
            <Card className="border-border/60 hover:border-indigo-500/20 hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
                  <ArrowRightLeft className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold">IGST</CardTitle>
                  <CardDescription>Inter-State Transactions</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                When a transaction happens between two different states (e.g., Delhi to Haryana), a single <strong>IGST (Integrated GST)</strong> is charged. The central government collects the total tax and routes portions to the destination state.
              </CardContent>
            </Card>

            {/* Card 3: Exclusive vs Inclusive */}
            <Card className="border-border/60 hover:border-indigo-500/20 hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
                  <BookOpen className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold">Exclusive vs Inclusive</CardTitle>
                  <CardDescription>Calculation Types</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                <strong>GST Exclusive</strong> means tax is calculated on top of the base price. <strong>GST Inclusive</strong> means the tax amount is already built into the final selling price, and must be backed out to find the base value.
              </CardContent>
            </Card>

          </div>

          {/* GST Slabs Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
            
            {/* Rates Table Card */}
            <Card className="lg:col-span-7 border-border/60">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <FileText className="size-5 text-indigo-500" /> Standard GST Slabs in India
                </CardTitle>
                <CardDescription>
                  Predefined tax slabs determined by the GST Council for various product categories.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-border/60 bg-muted/30">
                        <th className="py-3 px-4 font-bold text-foreground w-24">Slab Rate</th>
                        <th className="py-3 px-4 font-bold text-foreground">Common Categories / Items</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">0%</td>
                        <td className="py-3 px-4 text-muted-foreground">Essential groceries (milk, eggs, salt), books, fresh fruits, vegetables, handloom.</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">3%</td>
                        <td className="py-3 px-4 text-muted-foreground">Gold, silver, diamonds, platinum, and precious jewelry.</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">5%</td>
                        <td className="py-3 px-4 text-muted-foreground">Packaged food items, tea, coffee, life-saving drugs, domestic LPG, clothing under ₹1,000.</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">12%</td>
                        <td className="py-3 px-4 text-muted-foreground">Mobile phones, processed food, butter, ghee, computers, apparel above ₹1,000.</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">18%</td>
                        <td className="py-3 px-4 text-muted-foreground">IT services, restaurants, software, telecom, cosmetics, banking, premium goods.</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">28%</td>
                        <td className="py-3 px-4 text-muted-foreground">Luxury cars, motorcycles, tobacco, aerated drinks, air conditioners, pan masala.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Quick FAQs Card */}
            <Card className="lg:col-span-5 border-border/60 flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <HelpCircle className="size-5 text-teal-500" /> Frequently Asked Questions
                </CardTitle>
                <CardDescription>
                  Quick answers to common tax queries.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-1">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">How is GST Inclusive Amount calculated?</h4>
                  <p className="text-xs text-muted-foreground">
                    Base Amount = Total Value / (1 + Rate / 100). The remaining portion is the tax.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">What is the difference between CGST & SGST?</h4>
                  <p className="text-xs text-muted-foreground">
                    They are identical in rate but collected by different government bodies for local intra-state sales (50% to Center, 50% to State).
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">Who is required to pay GST?</h4>
                  <p className="text-xs text-muted-foreground">
                    Businesses and service providers with turnovers exceeding the specified threshold limit (typically ₹20L to ₹40L depending on category).
                  </p>
                </div>
                
                {/* Visual guarantee badge */}
                <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>Calculations align exactly with Section 15 of the CGST Act rules.</span>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

