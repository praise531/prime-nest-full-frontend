"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Eye, EyeOff, Check } from "lucide-react"

export default function SignupPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    agreeTerms: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
      return
    }
    
    setIsLoading(true)
    // Simulate signup - in production, this would call your auth API
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 1000)
  }

  const passwordRequirements = [
    { met: formData.password.length >= 8, text: "At least 8 characters" },
    { met: /[A-Z]/.test(formData.password), text: "One uppercase letter" },
    { met: /[0-9]/.test(formData.password), text: "One number" },
    { met: /[^A-Za-z0-9]/.test(formData.password), text: "One special character" },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="bg-white shadow-xl border-0">
          <CardContent className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold text-slate-900 mb-6">
                <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                    <path d="M16 6L6 14V26H12V18H20V26H26V14L16 6Z" fill="white" />
                  </svg>
                </div>
                Prime Nest
              </Link>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Create Your Account</h1>
              <p className="text-slate-500 text-sm">
                {step === 1 ? "Enter your details to get started" : "Choose your role on the platform"}
              </p>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex-1 h-1 rounded ${step >= 1 ? "bg-teal-600" : "bg-slate-200"}`} />
              <div className={`flex-1 h-1 rounded ${step >= 2 ? "bg-teal-600" : "bg-slate-200"}`} />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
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
                    <Label htmlFor="password" className="text-slate-700">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        className="h-12 pr-12 border-slate-300 focus:border-teal-600 focus:ring-teal-600"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {formData.password && (
                      <div className="space-y-2 mt-3">
                        {passwordRequirements.map((req) => (
                          <div key={req.text} className="flex items-center gap-2 text-xs">
                            <Check className={`w-4 h-4 ${req.met ? "text-green-500" : "text-slate-300"}`} />
                            <span className={req.met ? "text-green-600" : "text-slate-500"}>{req.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-4">
                    <Label className="text-slate-700">I want to...</Label>
                    <div className="grid gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: "buyer" })}
                        className={`p-6 border-2 rounded-xl text-left transition-all ${
                          formData.role === "buyer"
                            ? "border-teal-600 bg-teal-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="font-semibold text-slate-900 mb-1">Buy Property</div>
                        <div className="text-sm text-slate-500">
                          I&apos;m looking to purchase real estate securely
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: "seller" })}
                        className={`p-6 border-2 rounded-xl text-left transition-all ${
                          formData.role === "seller"
                            ? "border-teal-600 bg-teal-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="font-semibold text-slate-900 mb-1">Sell Property</div>
                        <div className="text-sm text-slate-500">
                          I want to list and sell my properties
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: "both" })}
                        className={`p-6 border-2 rounded-xl text-left transition-all ${
                          formData.role === "both"
                            ? "border-teal-600 bg-teal-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="font-semibold text-slate-900 mb-1">Both</div>
                        <div className="text-sm text-slate-500">
                          I want to both buy and sell properties
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                      className="mt-1 w-4 h-4 text-teal-600 border-slate-300 rounded focus:ring-teal-600"
                      required
                    />
                    <label htmlFor="terms" className="text-sm text-slate-600">
                      I agree to the{" "}
                      <Link href="#" className="text-teal-600 hover:underline">Terms of Service</Link>
                      {" "}and{" "}
                      <Link href="#" className="text-teal-600 hover:underline">Privacy Policy</Link>
                    </label>
                  </div>
                </>
              )}

              <div className="flex gap-4">
                {step === 2 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1 h-12 border-slate-300 text-slate-700"
                  >
                    Back
                  </Button>
                )}
                <Button
                  type="submit"
                  className="flex-1 h-12 bg-teal-600 hover:bg-teal-700 text-white font-medium"
                  disabled={isLoading || (step === 2 && (!formData.role || !formData.agreeTerms))}
                >
                  {isLoading ? "Creating account..." : step === 1 ? "Continue" : "Create Account"}
                </Button>
              </div>
            </form>

            {/* Footer */}
            <div className="text-center mt-8 text-sm text-slate-600">
              Already have an account?{" "}
              <Link href="/login" className="text-teal-600 font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
