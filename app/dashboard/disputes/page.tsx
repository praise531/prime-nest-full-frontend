"use client"

import { AlertTriangle, Clock, CheckCircle, XCircle, MessageSquare, FileText, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const disputes = [
  {
    id: "DSP-001",
    transaction: "TXN-005",
    property: "654 Cedar Lane, Phoenix AZ",
    reason: "Undisclosed property damage",
    amount: 289000,
    status: "under_review",
    filedDate: "Jan 10, 2024",
    counterparty: "Lisa Anderson",
  },
  {
    id: "DSP-002",
    transaction: "TXN-008",
    property: "987 Birch Way, Miami FL",
    reason: "Contract violation",
    amount: 412000,
    status: "resolved",
    filedDate: "Dec 15, 2023",
    counterparty: "James Williams",
    resolution: "Partial refund issued",
  },
  {
    id: "DSP-003",
    transaction: "TXN-011",
    property: "246 Spruce Ave, Chicago IL",
    reason: "Failed inspection issues not addressed",
    amount: 358000,
    status: "pending_response",
    filedDate: "Jan 8, 2024",
    counterparty: "Maria Garcia",
  },
]

const statusStyles: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof Clock }> = {
  under_review: { label: "Under Review", variant: "default", icon: Clock },
  pending_response: { label: "Pending Response", variant: "secondary", icon: AlertTriangle },
  resolved: { label: "Resolved", variant: "outline", icon: CheckCircle },
  rejected: { label: "Rejected", variant: "destructive", icon: XCircle },
}

export default function DisputesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Disputes</h1>
          <p className="text-muted-foreground">Manage and resolve transaction disputes</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <AlertTriangle className="h-4 w-4 mr-2" />
              File New Dispute
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>File a Dispute</DialogTitle>
              <DialogDescription>
                Submit a dispute for review by our resolution team
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label>Transaction</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transaction" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="txn-001">TXN-001 - 123 Oak Street</SelectItem>
                    <SelectItem value="txn-002">TXN-002 - 456 Pine Avenue</SelectItem>
                    <SelectItem value="txn-004">TXN-004 - 321 Elm Court</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Reason for Dispute</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="damage">Undisclosed Property Damage</SelectItem>
                    <SelectItem value="contract">Contract Violation</SelectItem>
                    <SelectItem value="inspection">Inspection Issues</SelectItem>
                    <SelectItem value="title">Title Issues</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  placeholder="Provide detailed information about the dispute..."
                  rows={4}
                />
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Supporting Documents</p>
                    <p className="text-sm text-muted-foreground">
                      Upload any relevant evidence (photos, contracts, communications)
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      Upload Files
                    </Button>
                  </div>
                </div>
              </div>
              <Button className="w-full">Submit Dispute</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">1</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Resolved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Messages</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Disputes Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Disputes</CardTitle>
          <CardDescription>View and manage your dispute cases</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dispute ID</TableHead>
                <TableHead>Transaction</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Filed Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {disputes.map((dispute) => {
                const status = statusStyles[dispute.status]
                const StatusIcon = status.icon
                return (
                  <TableRow key={dispute.id}>
                    <TableCell className="font-medium">{dispute.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{dispute.transaction}</p>
                        <p className="text-sm text-muted-foreground">{dispute.property}</p>
                      </div>
                    </TableCell>
                    <TableCell>{dispute.reason}</TableCell>
                    <TableCell>${dispute.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={status.variant} className="gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>{dispute.filedDate}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Resolution Process */}
      <Card>
        <CardHeader>
          <CardTitle>Dispute Resolution Process</CardTitle>
          <CardDescription>How we handle disputes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h3 className="font-medium mb-1">File Dispute</h3>
              <p className="text-sm text-muted-foreground">
                Submit your dispute with supporting documentation
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">2</span>
              </div>
              <h3 className="font-medium mb-1">Review</h3>
              <p className="text-sm text-muted-foreground">
                Our team reviews all evidence and contacts both parties
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">3</span>
              </div>
              <h3 className="font-medium mb-1">Mediation</h3>
              <p className="text-sm text-muted-foreground">
                We facilitate communication to reach a resolution
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">4</span>
              </div>
              <h3 className="font-medium mb-1">Resolution</h3>
              <p className="text-sm text-muted-foreground">
                Final decision is made and funds are released accordingly
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
