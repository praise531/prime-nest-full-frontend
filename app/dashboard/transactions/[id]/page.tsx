"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, MessageSquare, FileText, Clock, CheckCircle, AlertTriangle, Send, Paperclip, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const transactionData = {
  id: "TXN-001",
  property: "123 Oak Street",
  address: "123 Oak Street, Austin, TX 78701",
  amount: 485000,
  earnestMoney: 15000,
  status: "in_escrow",
  role: "buyer",
  counterparty: {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "/placeholder-user.jpg",
  },
  createdAt: "2024-01-15",
  closingDate: "2024-02-28",
  progress: 60,
}

const timeline = [
  { id: 1, title: "Transaction Created", date: "Jan 15, 2024", status: "completed", description: "Transaction initiated by buyer" },
  { id: 2, title: "Seller Accepted", date: "Jan 16, 2024", status: "completed", description: "Seller agreed to terms" },
  { id: 3, title: "Earnest Money Deposited", date: "Jan 18, 2024", status: "completed", description: "$15,000 deposited to escrow" },
  { id: 4, title: "Inspection Period", date: "Jan 20 - Feb 3", status: "current", description: "Home inspection in progress" },
  { id: 5, title: "Appraisal", date: "Pending", status: "pending", description: "Property appraisal scheduled" },
  { id: 6, title: "Final Walkthrough", date: "Pending", status: "pending", description: "Final property inspection" },
  { id: 7, title: "Closing", date: "Feb 28, 2024", status: "pending", description: "Transfer of ownership" },
]

const documents = [
  { id: 1, name: "Purchase Agreement.pdf", size: "2.4 MB", uploadedAt: "Jan 15, 2024" },
  { id: 2, name: "Property Disclosure.pdf", size: "1.1 MB", uploadedAt: "Jan 16, 2024" },
  { id: 3, name: "Title Report.pdf", size: "890 KB", uploadedAt: "Jan 18, 2024" },
  { id: 4, name: "Inspection Report.pdf", size: "5.2 MB", uploadedAt: "Jan 25, 2024" },
]

const messages = [
  { id: 1, sender: "Sarah Johnson", message: "Hi! I've uploaded the property disclosure document.", time: "2 hours ago", isMe: false },
  { id: 2, sender: "You", message: "Great, thanks! I've scheduled the home inspection for next Tuesday.", time: "1 hour ago", isMe: true },
  { id: 3, sender: "Sarah Johnson", message: "Perfect. Let me know if you need access to the property before then.", time: "45 min ago", isMe: false },
]

export default function TransactionDetailsPage() {
  const [newMessage, setNewMessage] = useState("")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/transactions">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{transactionData.property}</h1>
              <Badge variant="default">In Escrow</Badge>
            </div>
            <p className="text-muted-foreground">{transactionData.id} - {transactionData.address}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Raise Dispute
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Purchase Price</p>
            <p className="text-2xl font-bold">${transactionData.amount.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">In Escrow</p>
            <p className="text-2xl font-bold text-primary">${transactionData.earnestMoney.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Your Role</p>
            <p className="text-2xl font-bold capitalize">{transactionData.role}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Closing Date</p>
            <p className="text-2xl font-bold">{transactionData.closingDate}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Timeline & Documents */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="timeline">
            <TabsList>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>
            <TabsContent value="timeline" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Progress</CardTitle>
                  <CardDescription>Track the status of your transaction</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {timeline.map((item, index) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              item.status === "completed"
                                ? "bg-primary text-primary-foreground"
                                : item.status === "current"
                                ? "bg-primary/20 text-primary border-2 border-primary"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {item.status === "completed" ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <Clock className="h-5 w-5" />
                            )}
                          </div>
                          {index < timeline.length - 1 && (
                            <div
                              className={`w-0.5 h-16 ${
                                item.status === "completed" ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{item.title}</h4>
                            <span className="text-sm text-muted-foreground">{item.date}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="documents" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Documents</CardTitle>
                    <CardDescription>All documents related to this transaction</CardDescription>
                  </div>
                  <Button>
                    <Paperclip className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {doc.size} - Uploaded {doc.uploadedAt}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Chat & Counterparty */}
        <div className="space-y-6">
          {/* Counterparty Card */}
          <Card>
            <CardHeader>
              <CardTitle>Counterparty</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={transactionData.counterparty.avatar || "/placeholder.svg"} />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{transactionData.counterparty.name}</p>
                  <p className="text-sm text-muted-foreground">{transactionData.counterparty.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat Card */}
          <Card className="flex flex-col h-[400px]">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.isMe
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {!msg.isMe && (
                      <p className="text-xs font-medium mb-1">{msg.sender}</p>
                    )}
                    <p className="text-sm">{msg.message}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <Button size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
