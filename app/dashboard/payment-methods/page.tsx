"use client"

import { useState } from "react"
import { CreditCard, Building2, Plus, Trash2, Star, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const paymentMethods = [
  {
    id: 1,
    type: "bank",
    name: "Chase Bank",
    accountType: "Checking",
    last4: "4532",
    isDefault: true,
    verified: true,
  },
  {
    id: 2,
    type: "bank",
    name: "Bank of America",
    accountType: "Savings",
    last4: "8821",
    isDefault: false,
    verified: true,
  },
  {
    id: 3,
    type: "card",
    name: "Visa",
    cardType: "Credit",
    last4: "9012",
    expiry: "12/26",
    isDefault: false,
    verified: true,
  },
]

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState(paymentMethods)

  const setDefault = (id: number) => {
    setMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    )
  }

  const deleteMethod = (id: number) => {
    setMethods((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Payment Methods</h1>
          <p className="text-muted-foreground">Manage your linked accounts and cards</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Payment Method
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Payment Method</DialogTitle>
              <DialogDescription>
                Link a new bank account or card to your account
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="bank" className="pt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="bank">Bank Account</TabsTrigger>
                <TabsTrigger value="card">Debit/Credit Card</TabsTrigger>
              </TabsList>
              <TabsContent value="bank" className="space-y-4 mt-4">
                <div>
                  <Label>Bank Name</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your bank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chase">Chase</SelectItem>
                      <SelectItem value="boa">Bank of America</SelectItem>
                      <SelectItem value="wells">Wells Fargo</SelectItem>
                      <SelectItem value="citi">Citibank</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Account Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checking">Checking</SelectItem>
                      <SelectItem value="savings">Savings</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Routing Number</Label>
                  <Input placeholder="9 digits" maxLength={9} />
                </div>
                <div>
                  <Label>Account Number</Label>
                  <Input placeholder="Account number" />
                </div>
                <div>
                  <Label>Confirm Account Number</Label>
                  <Input placeholder="Re-enter account number" />
                </div>
                <Button className="w-full">Link Bank Account</Button>
              </TabsContent>
              <TabsContent value="card" className="space-y-4 mt-4">
                <div>
                  <Label>Card Number</Label>
                  <Input placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expiry Date</Label>
                    <Input placeholder="MM/YY" />
                  </div>
                  <div>
                    <Label>CVV</Label>
                    <Input placeholder="123" maxLength={4} />
                  </div>
                </div>
                <div>
                  <Label>Cardholder Name</Label>
                  <Input placeholder="Name on card" />
                </div>
                <div>
                  <Label>Billing ZIP Code</Label>
                  <Input placeholder="12345" maxLength={5} />
                </div>
                <Button className="w-full">Add Card</Button>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Banner */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Secure Payment Processing</p>
              <p className="text-sm text-muted-foreground">
                All payment information is encrypted and securely stored. We never share your
                financial details with third parties.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bank Accounts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Bank Accounts
          </CardTitle>
          <CardDescription>Linked bank accounts for deposits and withdrawals</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {methods
            .filter((m) => m.type === "bank")
            .map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{method.name}</p>
                      {method.isDefault && (
                        <Badge variant="secondary" className="gap-1">
                          <Star className="h-3 w-3" />
                          Default
                        </Badge>
                      )}
                      {method.verified && (
                        <Badge variant="outline" className="gap-1 text-green-600">
                          <Check className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {method.accountType} ****{method.last4}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!method.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDefault(method.id)}
                    >
                      Set Default
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => deleteMethod(method.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
        </CardContent>
      </Card>

      {/* Cards */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Cards
          </CardTitle>
          <CardDescription>Linked debit and credit cards</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {methods
            .filter((m) => m.type === "card")
            .map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <CreditCard className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{method.name} ****{method.last4}</p>
                      {method.isDefault && (
                        <Badge variant="secondary" className="gap-1">
                          <Star className="h-3 w-3" />
                          Default
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {"cardType" in method ? method.cardType : ""} - Expires {"expiry" in method ? method.expiry : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!method.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDefault(method.id)}
                    >
                      Set Default
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => deleteMethod(method.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          {methods.filter((m) => m.type === "card").length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <CreditCard className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No cards linked yet</p>
              <p className="text-sm">Add a card to enable quick payments</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Verification Note */}
      <Card>
        <CardHeader>
          <CardTitle>Account Verification</CardTitle>
          <CardDescription>Why we verify your payment methods</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Fraud Prevention</p>
                <p className="text-sm text-muted-foreground">
                  Verification helps protect against unauthorized transactions
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Faster Transfers</p>
                <p className="text-sm text-muted-foreground">
                  Verified accounts enable instant deposits and withdrawals
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Higher Limits</p>
                <p className="text-sm text-muted-foreground">
                  Verified accounts have higher transaction limits
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
