import Link from "next/link"
import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  ShieldCheck,
  FileText,
  Clock,
  LayoutGrid,
  MessageSquare,
  Wallet,
  Lock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-white min-h-[85vh] flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Hero Text */}
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-xs font-semibold rounded-full mb-6">
                  Trusted by 10,000+ Users
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight text-balance">
                  Real Estate Transactions,{" "}
                  <span className="text-teal-600">Simplified & Secured</span>
                </h1>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Prime Nest revolutionizes property transactions with secure escrow services,
                  verified listings, and transparent dealings. Buy, sell, and invest in real estate
                  with complete peace of mind.
                </p>
                <div className="flex flex-wrap gap-4 mb-12">
                  <Link href="/signup">
                    <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                      Start Free Today
                    </Button>
                  </Link>
                  <Link href="/how-it-works">
                    <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 bg-transparent">
                      See How It Works
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                  <div className="text-center">
                    <span className="block text-2xl lg:text-3xl font-bold text-slate-900">$2.5B+</span>
                    <span className="text-sm text-slate-500">Transactions Secured</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-2xl lg:text-3xl font-bold text-slate-900">15,000+</span>
                    <span className="text-sm text-slate-500">Properties Listed</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-2xl lg:text-3xl font-bold text-slate-900">99.9%</span>
                    <span className="text-sm text-slate-500">Success Rate</span>
                  </div>
                </div>
              </div>

              {/* Hero Visual */}
              <div className="hidden lg:block">
                <div className="bg-white rounded-2xl p-8 shadow-xl relative">
                  <div className="absolute -top-5 -right-5 w-24 h-24 bg-teal-600 opacity-10 rounded-full" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl flex items-center justify-center text-white">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Escrow Protected</div>
                      <div className="text-sm text-slate-500">100% Secure Funds</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-5 mb-4">
                    <div className="text-sm text-slate-500 mb-2">Current Deal Value</div>
                    <div className="text-4xl font-bold text-slate-900">$485,000</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-teal-50 rounded-lg p-4 text-center">
                      <div className="text-xl font-semibold text-teal-600">12</div>
                      <div className="text-xs text-slate-500">Active Deals</div>
                    </div>
                    <div className="bg-teal-50 rounded-lg p-4 text-center">
                      <div className="text-xl font-semibold text-teal-600">48</div>
                      <div className="text-xs text-slate-500">Completed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                What Prime Nest Solves
              </h2>
              <p className="text-lg text-slate-600">
                Traditional real estate transactions are plagued with risks and inefficiencies.
                We&apos;re here to change that.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Payment Fraud Risk</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Wire fraud and payment scams cost buyers millions annually. Our escrow system
                    eliminates this risk entirely.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Document Chaos</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    No more lost paperwork or version confusion. All documents are digitally
                    stored, verified, and accessible.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Slow Transactions</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Traditional closings take weeks. Prime Nest streamlines the process, cutting
                    transaction time by up to 60%.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Ecosystem Section */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                The Prime Nest Ecosystem
              </h2>
              <p className="text-lg text-slate-300">
                Everything you need for seamless property transactions, all in one platform.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-teal-400">
                  <LayoutGrid className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Property Marketplace</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Browse verified listings from trusted sellers. Every property is vetted before
                    appearing on our platform.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-teal-400">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Secure Escrow</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Funds are held safely until all transaction conditions are met. Protection for
                    both buyers and sellers.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-teal-400">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Direct Messaging</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Communicate directly with buyers, sellers, and agents. All conversations are
                    encrypted and logged.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-teal-400">
                  <Wallet className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Digital Wallet</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Manage your funds, track transactions, and make instant payments all from your
                    secure wallet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Trust & Security First
              </h2>
              <p className="text-lg text-slate-600">
                Your security is our top priority. Here&apos;s how we protect every transaction.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Bank-Level Encryption</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    256-bit SSL encryption protects all data transmissions. Your information is
                    always secure.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Verified Users</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Every user undergoes identity verification. Deal only with authenticated,
                    trusted parties.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-6">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Escrow Protection</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Funds are held securely and released only when all conditions are satisfied by
                    both parties.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Real Estate Experience?
              </h2>
              <p className="text-lg text-slate-300 mb-8">
                Join thousands of satisfied users who trust Prime Nest for their property
                transactions. Start today - it&apos;s free.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/marketplace">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                  >
                    Explore Marketplace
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
