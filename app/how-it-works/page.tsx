import Link from "next/link"
import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  UserPlus,
  Search,
  Handshake,
  Shield,
  FileCheck,
  DollarSign,
  Home,
  CheckCircle,
} from "lucide-react"

const buyerSteps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description: "Sign up in minutes with our simple verification process. Get access to thousands of verified property listings.",
  },
  {
    icon: Search,
    title: "Find Your Property",
    description: "Browse our marketplace of verified listings. Use filters to find exactly what you're looking for.",
  },
  {
    icon: Handshake,
    title: "Make an Offer",
    description: "Found your dream property? Submit an offer directly through the platform with one click.",
  },
  {
    icon: Shield,
    title: "Secure Escrow",
    description: "Your funds are held safely in our secure escrow until all conditions are met by both parties.",
  },
  {
    icon: FileCheck,
    title: "Complete Due Diligence",
    description: "Review all documents, conduct inspections, and complete any required verifications.",
  },
  {
    icon: Home,
    title: "Close the Deal",
    description: "Once everything checks out, funds are released and the property is yours. Welcome home!",
  },
]

const sellerSteps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description: "Sign up and complete our seller verification process to start listing properties.",
  },
  {
    icon: Home,
    title: "List Your Property",
    description: "Upload photos, add details, and set your price. Our team will verify your listing.",
  },
  {
    icon: Search,
    title: "Attract Buyers",
    description: "Your listing reaches thousands of verified buyers actively looking for properties.",
  },
  {
    icon: Handshake,
    title: "Receive Offers",
    description: "Review and negotiate offers directly through the platform. Accept the best deal.",
  },
  {
    icon: Shield,
    title: "Secure Transaction",
    description: "Buyer's funds are secured in escrow, giving you confidence the deal will close.",
  },
  {
    icon: DollarSign,
    title: "Get Paid",
    description: "Once the transaction completes, funds are released directly to your account.",
  },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-xs font-semibold rounded-full mb-6">
                How It Works
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
                Simple, Secure Real Estate Transactions
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Whether you&apos;re buying or selling, Prime Nest makes the process straightforward
                and secure. Here&apos;s how it works.
              </p>
            </div>
          </div>
        </section>

        {/* For Buyers */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full mb-4">
                For Buyers
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Your Path to Property Ownership
              </h2>
              <p className="text-lg text-slate-600">
                From search to keys in hand, we make buying property simple and secure.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {buyerSteps.map((step, index) => (
                <Card key={step.title} className="bg-white border-slate-200 hover:shadow-lg transition-all relative">
                  <CardContent className="p-8">
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl flex items-center justify-center text-white mb-6">
                      <step.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">{step.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* For Sellers */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-slate-900 text-white text-sm font-semibold rounded-full mb-4">
                For Sellers
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Sell Your Property with Confidence
              </h2>
              <p className="text-lg text-slate-600">
                Reach verified buyers and close deals securely with our escrow protection.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sellerSteps.map((step, index) => (
                <Card key={step.title} className="bg-slate-50 border-slate-200 hover:shadow-lg transition-all relative">
                  <CardContent className="p-8">
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-white mb-6">
                      <step.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">{step.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Escrow Explained */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 bg-teal-600 text-white text-sm font-semibold rounded-full mb-6">
                  Escrow Protection
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                  How Our Escrow Service Works
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Buyer Deposits Funds</h4>
                      <p className="text-slate-400 text-sm">
                        The buyer securely deposits the agreed amount into our escrow account.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Conditions Are Met</h4>
                      <p className="text-slate-400 text-sm">
                        Both parties complete their obligations - inspections, paperwork, etc.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Funds Released</h4>
                      <p className="text-slate-400 text-sm">
                        Once verified, funds are released to the seller and ownership transfers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 rounded-2xl p-8 lg:p-12">
                <div className="text-center">
                  <div className="w-24 h-24 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Shield className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">100% Protected</h3>
                  <p className="text-slate-400 mb-8">
                    Your money is held in secure, insured accounts until the transaction completes.
                    Both parties are protected at every step.
                  </p>
                  <Link href="/signup">
                    <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                      Get Started Today
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Join thousands of users who trust Prime Nest for secure real estate transactions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 bg-transparent">
                    Contact Sales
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
