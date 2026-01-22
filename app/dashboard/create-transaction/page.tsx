"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Upload, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"

const steps = [
  { id: 1, title: "Role", description: "Select your role" },
  { id: 2, title: "Property", description: "Property details" },
  { id: 3, title: "Terms", description: "Transaction terms" },
  { id: 4, title: "Documents", description: "Upload documents" },
  { id: 5, title: "Review", description: "Confirm details" },
]

export default function CreateTransactionPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    role: "",
    propertyType: "",
    propertyAddress: "",
    city: "",
    state: "",
    zipCode: "",
    purchasePrice: "",
    earnestMoney: "",
    closingDate: "",
    inspectionPeriod: "",
    contingencies: [] as string[],
    counterpartyEmail: "",
    notes: "",
    agreeToTerms: false,
  })

  const updateFormData = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/transactions">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create New Transaction</h1>
          <p className="text-muted-foreground">Set up a secure escrow transaction</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  currentStep > step.id
                    ? "bg-primary text-primary-foreground"
                    : currentStep === step.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
              </div>
              <div className="hidden sm:block mt-2 text-center">
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-1 w-8 sm:w-16 md:w-24 mx-2 rounded ${
                  currentStep > step.id ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Steps */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>{steps[currentStep - 1].description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Role Selection */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <Label>What is your role in this transaction?</Label>
              <RadioGroup
                value={formData.role}
                onValueChange={(value) => updateFormData("role", value)}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <Label
                  htmlFor="buyer"
                  className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    formData.role === "buyer" ? "border-primary bg-primary/5" : "hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="buyer" id="buyer" />
                  <div>
                    <p className="font-medium">I am the Buyer</p>
                    <p className="text-sm text-muted-foreground">
                      You are purchasing a property and will deposit funds into escrow
                    </p>
                  </div>
                </Label>
                <Label
                  htmlFor="seller"
                  className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    formData.role === "seller" ? "border-primary bg-primary/5" : "hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="seller" id="seller" />
                  <div>
                    <p className="font-medium">I am the Seller</p>
                    <p className="text-sm text-muted-foreground">
                      You are selling a property and will receive funds from escrow
                    </p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 2: Property Details */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="propertyType">Property Type</Label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) => updateFormData("propertyType", value)}
                >
                  <SelectTrigger id="propertyType">
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single_family">Single Family Home</SelectItem>
                    <SelectItem value="condo">Condominium</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="multi_family">Multi-Family</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="propertyAddress">Property Address</Label>
                <Input
                  id="propertyAddress"
                  value={formData.propertyAddress}
                  onChange={(e) => updateFormData("propertyAddress", e.target.value)}
                  placeholder="123 Main Street"
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    placeholder="Austin"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Select
                    value={formData.state}
                    onValueChange={(value) => updateFormData("state", value)}
                  >
                    <SelectTrigger id="state">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TX">Texas</SelectItem>
                      <SelectItem value="CA">California</SelectItem>
                      <SelectItem value="FL">Florida</SelectItem>
                      <SelectItem value="NY">New York</SelectItem>
                      <SelectItem value="WA">Washington</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => updateFormData("zipCode", e.target.value)}
                    placeholder="78701"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Transaction Terms */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="purchasePrice">Purchase Price</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="purchasePrice"
                      type="number"
                      value={formData.purchasePrice}
                      onChange={(e) => updateFormData("purchasePrice", e.target.value)}
                      placeholder="450,000"
                      className="pl-8"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="earnestMoney">Earnest Money Deposit</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="earnestMoney"
                      type="number"
                      value={formData.earnestMoney}
                      onChange={(e) => updateFormData("earnestMoney", e.target.value)}
                      placeholder="10,000"
                      className="pl-8"
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="closingDate">Expected Closing Date</Label>
                  <Input
                    id="closingDate"
                    type="date"
                    value={formData.closingDate}
                    onChange={(e) => updateFormData("closingDate", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="inspectionPeriod">Inspection Period (Days)</Label>
                  <Select
                    value={formData.inspectionPeriod}
                    onValueChange={(value) => updateFormData("inspectionPeriod", value)}
                  >
                    <SelectTrigger id="inspectionPeriod">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 Days</SelectItem>
                      <SelectItem value="10">10 Days</SelectItem>
                      <SelectItem value="14">14 Days</SelectItem>
                      <SelectItem value="21">21 Days</SelectItem>
                      <SelectItem value="30">30 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="counterpartyEmail">Counterparty Email</Label>
                <Input
                  id="counterpartyEmail"
                  type="email"
                  value={formData.counterpartyEmail}
                  onChange={(e) => updateFormData("counterpartyEmail", e.target.value)}
                  placeholder="seller@example.com"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  We'll send an invitation to join this transaction
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Documents */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
                <p className="font-medium mb-1">Upload Documents</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop files here, or click to browse
                </p>
                <Button variant="outline">Browse Files</Button>
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Recommended Documents</p>
                    <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                      <li>- Purchase Agreement</li>
                      <li>- Property Disclosure</li>
                      <li>- Proof of Funds</li>
                      <li>- Title Report</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => updateFormData("notes", e.target.value)}
                  placeholder="Any additional information about this transaction..."
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* Step 5: Review */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Transaction Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Role</span>
                      <span className="font-medium capitalize">{formData.role || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Property Type</span>
                      <span className="font-medium">{formData.propertyType || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Purchase Price</span>
                      <span className="font-medium">
                        {formData.purchasePrice ? `$${Number(formData.purchasePrice).toLocaleString()}` : "Not set"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Earnest Money</span>
                      <span className="font-medium">
                        {formData.earnestMoney ? `$${Number(formData.earnestMoney).toLocaleString()}` : "Not set"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold">Property Address</h3>
                  <p className="text-sm">
                    {formData.propertyAddress || "Address not provided"}
                    {formData.city && `, ${formData.city}`}
                    {formData.state && `, ${formData.state}`}
                    {formData.zipCode && ` ${formData.zipCode}`}
                  </p>
                  <h3 className="font-semibold pt-2">Timeline</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Closing Date</span>
                      <span className="font-medium">{formData.closingDate || "Not set"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Inspection Period</span>
                      <span className="font-medium">
                        {formData.inspectionPeriod ? `${formData.inspectionPeriod} Days` : "Not set"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t pt-6">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => updateFormData("agreeToTerms", checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    I agree to the Prime Nest Terms of Service and Escrow Agreement. I understand that
                    funds will be held securely until all conditions are met.
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            {currentStep < steps.length ? (
              <Button onClick={nextStep}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button disabled={!formData.agreeToTerms}>
                <Check className="h-4 w-4 mr-2" />
                Create Transaction
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
