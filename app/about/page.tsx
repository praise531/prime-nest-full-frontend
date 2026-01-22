import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Users, Award, Shield, Heart } from "lucide-react"

const teamMembers = [
  {
    name: "Sarah Chen",
    role: "CEO & Founder",
    bio: "15+ years in real estate and fintech",
  },
  {
    name: "Michael Torres",
    role: "CTO",
    bio: "Former VP Engineering at major tech company",
  },
  {
    name: "Emily Watson",
    role: "Head of Operations",
    bio: "Real estate attorney turned entrepreneur",
  },
  {
    name: "David Kim",
    role: "Head of Security",
    bio: "Cybersecurity expert with 10+ years experience",
  },
]

const values = [
  {
    icon: Shield,
    title: "Trust",
    description: "We build trust through transparency, security, and consistent delivery on our promises.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We foster a community of buyers, sellers, and professionals who support each other.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We operate with the highest ethical standards in everything we do.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in our platform, service, and user experience.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-xs font-semibold rounded-full mb-6">
                About Prime Nest
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
                Transforming Real Estate, One Transaction at a Time
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Founded with a vision to make real estate transactions secure, simple, and accessible
                to everyone. We&apos;re building the future of property transactions.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Prime Nest was born from a simple observation: real estate transactions are
                    unnecessarily complex, risky, and time-consuming. Our founders, having
                    experienced these challenges firsthand, set out to create a better way.
                  </p>
                  <p>
                    In 2020, we launched our platform with a focus on secure escrow services.
                    Since then, we&apos;ve grown to serve over 10,000 users and facilitate billions
                    in transactions.
                  </p>
                  <p>
                    Today, Prime Nest is the trusted choice for buyers, sellers, and real estate
                    professionals who value security, transparency, and efficiency.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-teal-600 mb-2">2020</div>
                    <div className="text-sm text-slate-500">Year Founded</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-teal-600 mb-2">10K+</div>
                    <div className="text-sm text-slate-500">Active Users</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-teal-600 mb-2">$2.5B</div>
                    <div className="text-sm text-slate-500">Transactions</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-teal-600 mb-2">99.9%</div>
                    <div className="text-sm text-slate-500">Success Rate</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="bg-slate-900 text-white border-0">
                <CardContent className="p-10">
                  <div className="w-14 h-14 bg-teal-600 rounded-xl flex items-center justify-center mb-6">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To democratize real estate transactions by providing secure, transparent, and
                    efficient escrow services that protect all parties and simplify the buying
                    and selling process.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-teal-600 text-white border-0">
                <CardContent className="p-10">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6">
                    <Eye className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-teal-50 leading-relaxed">
                    A world where every real estate transaction is secure, transparent, and
                    accessible. Where technology empowers people to buy and sell property with
                    confidence and ease.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Values</h2>
              <p className="text-lg text-slate-600">
                The principles that guide everything we do at Prime Nest.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <Card key={value.title} className="bg-white border-slate-200 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl flex items-center justify-center mx-auto mb-6 text-white">
                      <value.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">{value.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Leadership</h2>
              <p className="text-lg text-slate-600">
                Meet the team driving innovation in real estate transactions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <Card key={member.name} className="bg-slate-50 border-slate-200 text-center hover:shadow-lg transition-all">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-600 to-teal-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">{member.name}</h3>
                    <p className="text-teal-600 text-sm font-medium mb-3">{member.role}</p>
                    <p className="text-slate-500 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
