"use client"

import { useState } from "react"
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, CreditCard, Building2, Clock, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const walletData = {
  availableBalance: 24500,
  inEscrow: 485000,
  pendingWithdrawals: 5000,
  totalTransactions: 12,
}

const transactions = [
  { id: 1, type: "deposit", amount: 15000, description: "Earnest money - TXN-001", date: "Jan 18, 2024", status: "completed" },
  { id: 2, type: "deposit", amount: 10000, description: "Earnest money - TXN-004", date: "Jan 15, 2024", status: "completed" },
  { id: 3, type: "withdrawal", amount: 5000, description: "Withdrawal to Chase Bank", date: "Jan 12, 2024", status: "pending" },
  { id: 4, type: "deposit", amount: 4500, description: "Refund - TXN-003", date: "Jan 10, 2024", status: "completed" },
  { id: 5, type: "release", amount: 325000, description: "Released to seller - TXN-002", date: "Jan 8, 2024", status: "completed" },
]

const paymentMethods = [
  { id: 1, type: "bank", name: "Chase Bank", last4: "4532", isDefault: true },
  { id: 2, type: "card", name: "Visa", last4: "8821", isDefault: false },
]

export default function WalletPage() {
  const [withdrawAmount, setWithdrawAmount] = useState("")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Wallet</h1>
          <p className="text-muted-foreground">Manage your escrow funds and transactions</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <ArrowUpRight className="h-4 w-4 mr-2" />
                Withdraw
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Withdraw Funds</DialogTitle>
                <DialogDescription>
                  Transfer available funds to your linked bank account
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label>Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      type="number"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00"
                      className="pl-8"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Available: ${walletData.availableBalance.toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label>Destination</Label>
                  <Select defaultValue="1">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods
                        .filter((m) => m.type === "bank")
                        .map((method) => (
                          <SelectItem key={method.id} value={method.id.toString()}>
                            {method.name} ****{method.last4}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">Withdraw Funds</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Funds
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Funds</DialogTitle>
                <DialogDescription>
                  Deposit funds into your Prime Nest wallet
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label>Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input type="number" placeholder="0.00" className="pl-8" />
                  </div>
                </div>
                <div>
                  <Label>Payment Method</Label>
                  <Select defaultValue="1">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem key={method.id} value={method.id.toString()}>
                          {method.name} ****{method.last4}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">Add Funds</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-foreground/20 rounded-lg">
                <Wallet className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-primary-foreground/80">Available Balance</p>
                <p className="text-3xl font-bold">${walletData.availableBalance.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Escrow</p>
                <p className="text-2xl font-bold">${walletData.inEscrow.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <ArrowUpRight className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Withdrawals</p>
                <p className="text-2xl font-bold">${walletData.pendingWithdrawals.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-bold">{walletData.totalTransactions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Manage your linked accounts and cards</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Method
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    {method.type === "bank" ? (
                      <Building2 className="h-5 w-5" />
                    ) : (
                      <CreditCard className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{method.name}</p>
                    <p className="text-sm text-muted-foreground">****{method.last4}</p>
                  </div>
                </div>
                {method.isDefault && <Badge variant="secondary">Default</Badge>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Recent wallet activity</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-1.5 rounded-full ${
                          txn.type === "deposit"
                            ? "bg-green-100"
                            : txn.type === "withdrawal"
                            ? "bg-amber-100"
                            : "bg-blue-100"
                        }`}
                      >
                        {txn.type === "deposit" ? (
                          <ArrowDownLeft className="h-3 w-3 text-green-600" />
                        ) : txn.type === "withdrawal" ? (
                          <ArrowUpRight className="h-3 w-3 text-amber-600" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3 text-blue-600" />
                        )}
                      </div>
                      <span className="capitalize">{txn.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>{txn.description}</TableCell>
                  <TableCell>{txn.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={txn.status === "completed" ? "outline" : "secondary"}
                    >
                      {txn.status === "completed" ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <Clock className="h-3 w-3 mr-1" />
                      )}
                      {txn.status}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={`text-right font-medium ${
                      txn.type === "deposit"
                        ? "text-green-600"
                        : txn.type === "withdrawal"
                        ? "text-amber-600"
                        : "text-blue-600"
                    }`}
                  >
                    {txn.type === "deposit" ? "+" : "-"}${txn.amount.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
