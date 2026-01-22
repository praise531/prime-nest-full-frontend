import Link from "next/link"
import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, HelpCircle } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const plans = [
  {
    name: "Starter",
    description: "Perfect for individual buyers",
    price: "0",
    period: "per transaction",
    features: [
      "Browse all property listings",
      "Basic escrow protection",
      "Email support",
      "Document storage (up to 5 files)",
      "Mobile app access",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Professional",
    description: "For active buyers and sellers",
    price: "49",
    period: "per transaction",
    features: [
      "Everything in Starter",
      "Priority escrow processing",
      "24/7 phone support",
      "Unlimited document storage",
      "Advanced analytics",
      "Dispute resolution support",
      "Custom transaction milestones",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For real estate professionals",
    price: "199",
    period: "per month",
    features: [
      "Everything in Professional",
      "Unlimited transactions",
      "Dedicated account manager",
      "API access",
      "White-label options",
      "Custom integrations",
      "Advanced security features",
      "Team collaboration tools",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

const faqs = [
  {
    question: "How does escrow protection work?",
    answer: "When a buyer agrees to purchase a property, their funds are deposited into our secure escrow account. The funds are held safely until all transaction conditions are met by both parties. Once verified, the funds are released to the seller and ownership is transferred.",
  },
  {
    question: "What happens if a transaction falls through?",
    answer: "If a transaction doesn't complete, our escrow protection ensures your funds are safe. Depending on the terms agreed upon, funds may be returned to the buyer or held pending dispute resolution. Our team is available to help mediate any issues.",
  },
  {
    question: "Are there any hidden fees?",
    answer: "No, we believe in transparent pricing. The fees shown are the only fees you'll pay. There are no hidden charges, setup fees, or surprise costs. What you see is what you pay.",
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change your plan at any time. If you upgrade, you'll get immediate access to new features. If you downgrade, the change will take effect at the start of your next billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee for Professional and Enterprise plans. If you're not satisfied with our service, contact us within 30 days for a full refund.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use bank-level 256-bit SSL encryption for all data transmissions. Your documents and personal information are stored in secure, encrypted databases with multiple redundancies.",
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-xs font-semibold rounded-full mb-6">
                Simple Pricing
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
                Choose the Plan That Fits Your Needs
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Transparent pricing with no hidden fees. Start free and upgrade as you grow.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`bg-white relative ${
                    plan.popular
                      ? "border-teal-600 border-2 shadow-xl scale-105"
                      : "border-slate-200"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-teal-600 text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </div>
                  )}
                  <CardContent className="p-8">
                    <div className="text-center pb-8 border-b border-slate-200 mb-8">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                      <p className="text-slate-500 text-sm mb-6">{plan.description}</p>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-lg text-slate-500">$</span>
                        <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
                        <span className="text-slate-500 text-sm">/{plan.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href="/signup">
                      <Button
                        className={`w-full h-12 ${
                          plan.popular
                            ? "bg-teal-600 hover:bg-teal-700 text-white"
                            : "bg-slate-900 hover:bg-slate-800 text-white"
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Compare Plans
              </h2>
              <p className="text-lg text-slate-600">
                See all features and find the perfect plan for your needs.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-900">
                      Feature
                    </th>
                    <th className="text-center p-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-900">
                      Starter
                    </th>
                    <th className="text-center p-4 bg-teal-50 border-b border-teal-200 font-semibold text-teal-900">
                      Professional
                    </th>
                    <th className="text-center p-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-900">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Property Listings", "Unlimited", "Unlimited", "Unlimited"],
                    ["Escrow Protection", "Basic", "Priority", "Premium"],
                    ["Document Storage", "5 files", "Unlimited", "Unlimited"],
                    ["Support", "Email", "24/7 Phone", "Dedicated Manager"],
                    ["Analytics", "-", "Basic", "Advanced"],
                    ["API Access", "-", "-", "Full Access"],
                    ["Custom Integrations", "-", "-", "Available"],
                    ["White-Label", "-", "-", "Available"],
                  ].map(([feature, starter, pro, enterprise]) => (
                    <tr key={feature} className="border-b border-slate-200">
                      <td className="p-4 text-sm text-slate-600">{feature}</td>
                      <td className="p-4 text-center text-sm text-slate-600">{starter}</td>
                      <td className="p-4 text-center text-sm bg-teal-50/50 text-teal-700 font-medium">
                        {pro}
                      </td>
                      <td className="p-4 text-center text-sm text-slate-600">{enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-slate-600">
                Got questions? We&apos;ve got answers.
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border border-slate-200 rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-slate-300 mb-8">
                Join thousands of users who trust Prime Nest for secure real estate transactions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                    Start Free Today
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                  >
                    Talk to Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
