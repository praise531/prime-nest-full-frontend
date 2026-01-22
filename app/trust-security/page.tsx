import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  Lock,
  FileCheck,
  Eye,
  Server,
  Users,
  CheckCircle,
  Award,
  ShieldCheck,
  Fingerprint,
} from "lucide-react"

const securityFeatures = [
  {
    icon: Lock,
    title: "256-bit SSL Encryption",
    description: "Bank-level encryption protects all data transmissions. Your information is always secure.",
  },
  {
    icon: Fingerprint,
    title: "Two-Factor Authentication",
    description: "Add an extra layer of security to your account with 2FA via SMS or authenticator app.",
  },
  {
    icon: Server,
    title: "Secure Data Centers",
    description: "Your data is stored in SOC 2 Type II certified data centers with 24/7 monitoring.",
  },
  {
    icon: FileCheck,
    title: "Document Verification",
    description: "All documents are verified for authenticity using advanced AI and manual review.",
  },
  {
    icon: Users,
    title: "Identity Verification",
    description: "Every user undergoes KYC verification to ensure you only deal with real, verified parties.",
  },
  {
    icon: Eye,
    title: "Transaction Monitoring",
    description: "Real-time monitoring detects and prevents fraudulent activity before it happens.",
  },
]

const compliance = [
  {
    title: "SOC 2 Type II",
    description: "Certified for security, availability, and confidentiality controls.",
  },
  {
    title: "GDPR Compliant",
    description: "Full compliance with European data protection regulations.",
  },
  {
    title: "PCI DSS",
    description: "Payment Card Industry Data Security Standard certified.",
  },
  {
    title: "State Licensed",
    description: "Licensed to operate escrow services in all 50 states.",
  },
]

const escrowProtection = [
  {
    title: "Funds Held Securely",
    description: "All escrow funds are held in FDIC-insured accounts, separate from company operating funds.",
  },
  {
    title: "Release Conditions",
    description: "Funds are only released when all pre-agreed conditions are met by both parties.",
  },
  {
    title: "Dispute Resolution",
    description: "If issues arise, our dedicated team mediates to find fair resolutions.",
  },
  {
    title: "Insurance Coverage",
    description: "Additional insurance coverage protects against unforeseen circumstances.",
  },
]

export default function TrustSecurityPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-8 text-white">
                <Shield className="w-10 h-10" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
                Your Security is Our Priority
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                We&apos;ve built Prime Nest from the ground up with security at its core. Learn how
                we protect your transactions, data, and peace of mind.
              </p>
            </div>
          </div>
        </section>

        {/* Security Stats */}
        <section className="py-12 bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: "$2.5B+", label: "Secured Transactions" },
                { value: "99.99%", label: "Uptime" },
                { value: "0", label: "Security Breaches" },
                { value: "24/7", label: "Monitoring" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-teal-400 mb-2">{stat.value}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-lg text-slate-600">
                Multiple layers of protection keep your data and transactions safe.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {securityFeatures.map((feature) => (
                <Card key={feature.title} className="bg-white border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl flex items-center justify-center text-white mb-6">
                      <feature.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Escrow Protection */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full mb-6">
                  Escrow Protection
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                  How We Protect Your Funds
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Our escrow service acts as a neutral third party, holding funds securely until
                  all transaction conditions are met. This protects both buyers and sellers.
                </p>
                <div className="space-y-6">
                  {escrowProtection.map((item, index) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                        <p className="text-slate-600 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="bg-slate-900 border-0">
                <CardContent className="p-10 text-center">
                  <div className="w-24 h-24 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <ShieldCheck className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">FDIC Insured</h3>
                  <p className="text-slate-400 mb-8">
                    All escrow funds are held in FDIC-insured accounts, protecting your money up
                    to $250,000 per depositor.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-teal-400">$250K</div>
                      <div className="text-slate-500 text-sm">FDIC Coverage</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-teal-400">100%</div>
                      <div className="text-slate-500 text-sm">Fund Protection</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Compliance */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Compliance & Certifications
              </h2>
              <p className="text-lg text-slate-600">
                We adhere to the highest industry standards and regulatory requirements.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {compliance.map((item) => (
                <Card key={item.title} className="bg-white border-slate-200 text-center hover:shadow-lg transition-all">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-teal-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Trusted by Industry Leaders
              </h2>
              <p className="text-lg text-slate-300">
                Our security practices are recognized and trusted by leading organizations.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                "SOC 2 Certified",
                "GDPR Compliant",
                "PCI DSS Level 1",
                "ISO 27001",
              ].map((badge) => (
                <div key={badge} className="flex items-center justify-center gap-3 bg-white/5 rounded-xl p-6">
                  <CheckCircle className="w-6 h-6 text-teal-400" />
                  <span className="font-semibold">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
