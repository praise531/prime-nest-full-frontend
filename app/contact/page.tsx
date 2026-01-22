"use client"

import React from "react"

import { useState } from "react"
import { Header } from "@/components/prime-nest/header"
import { Footer } from "@/components/prime-nest/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Mail, Phone, MapPin, MessageSquare, Clock, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "support@primenest.com",
    subtext: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "+1 (555) 123-4567",
    subtext: "Mon-Fri, 9am-6pm EST",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "123 Finance Street",
    subtext: "New York, NY 10001",
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Monday - Friday",
    subtext: "9:00 AM - 6:00 PM EST",
  },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-18">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-xs font-semibold rounded-full mb-6">
                Get in Touch
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
                We&apos;re Here to Help
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Have questions about Prime Nest? Our team is ready to assist you with anything
                you need.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((item) => (
                <Card key={item.title} className="bg-white border-slate-200 hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white mb-4">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-slate-700">{item.description}</p>
                    <p className="text-slate-500 text-sm">{item.subtext}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <Card className="bg-white border-slate-200 shadow-lg">
                <CardContent className="p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                      <p className="text-slate-600 mb-6">
                        Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                      </p>
                      <Button
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormData({
                            firstName: "",
                            lastName: "",
                            email: "",
                            phone: "",
                            subject: "",
                            message: "",
                          })
                        }}
                        variant="outline"
                        className="border-slate-300 text-slate-700"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center text-white">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-slate-900">Send Us a Message</h2>
                          <p className="text-slate-500 text-sm">We&apos;ll respond within 24 hours</p>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="firstName" className="text-slate-700">First Name</Label>
                            <Input
                              id="firstName"
                              placeholder="John"
                              value={formData.firstName}
                              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                              required
                              className="h-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName" className="text-slate-700">Last Name</Label>
                            <Input
                              id="lastName"
                              placeholder="Doe"
                              value={formData.lastName}
                              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                              required
                              className="h-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-700">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="john@example.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                              className="h-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="text-slate-700">Phone Number (Optional)</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+1 (555) 123-4567"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="h-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-slate-700">Subject</Label>
                          <Select
                            value={formData.subject}
                            onValueChange={(value) => setFormData({ ...formData, subject: value })}
                          >
                            <SelectTrigger className="h-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600">
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="general">General Inquiry</SelectItem>
                              <SelectItem value="support">Technical Support</SelectItem>
                              <SelectItem value="sales">Sales Question</SelectItem>
                              <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                              <SelectItem value="feedback">Feedback</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-slate-700">Message</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us how we can help..."
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                            className="min-h-[150px] border-slate-300 focus:border-teal-600 focus:ring-teal-600 resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full h-12 bg-teal-600 hover:bg-teal-700 text-white font-medium"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Additional Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Before reaching out, you might find your answer in our FAQ section.
                  </p>
                  <div className="space-y-4">
                    {[
                      {
                        q: "How long does a typical transaction take?",
                        a: "Most transactions complete within 7-14 days, depending on complexity.",
                      },
                      {
                        q: "Is my money safe with Prime Nest?",
                        a: "Yes, all funds are held in FDIC-insured accounts with bank-level security.",
                      },
                      {
                        q: "Can I cancel a transaction?",
                        a: "Yes, you can cancel before the final release of funds, subject to our terms.",
                      },
                    ].map((faq) => (
                      <Card key={faq.q} className="bg-slate-50 border-slate-200">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-slate-900 mb-1">{faq.q}</h4>
                          <p className="text-slate-600 text-sm">{faq.a}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <Card className="bg-slate-900 border-0 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-slate-800 flex items-center justify-center">
                      <div className="text-center text-white">
                        <MapPin className="w-12 h-12 mx-auto mb-4 text-teal-400" />
                        <h3 className="font-semibold text-lg">Visit Our Office</h3>
                        <p className="text-slate-400 text-sm">123 Finance Street, New York, NY 10001</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
