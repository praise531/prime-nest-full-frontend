"use client"

import { useState } from "react"
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

const conversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "/placeholder-user.jpg",
    lastMessage: "Perfect. Let me know if you need access to the property.",
    time: "45 min ago",
    unread: 2,
    transaction: "TXN-001",
    online: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "/placeholder-user.jpg",
    lastMessage: "I've reviewed the inspection report. Looks good!",
    time: "2 hours ago",
    unread: 0,
    transaction: "TXN-002",
    online: false,
  },
  {
    id: 3,
    name: "Emily Wilson",
    avatar: "/placeholder-user.jpg",
    lastMessage: "Thank you for the smooth transaction!",
    time: "1 day ago",
    unread: 0,
    transaction: "TXN-003",
    online: true,
  },
  {
    id: 4,
    name: "David Brown",
    avatar: "/placeholder-user.jpg",
    lastMessage: "When can we schedule the final walkthrough?",
    time: "2 days ago",
    unread: 1,
    transaction: "TXN-004",
    online: false,
  },
]

const messages = [
  { id: 1, sender: "Sarah Johnson", message: "Hi! I've uploaded the property disclosure document.", time: "10:30 AM", isMe: false },
  { id: 2, sender: "You", message: "Great, thanks! I've scheduled the home inspection for next Tuesday.", time: "10:45 AM", isMe: true },
  { id: 3, sender: "Sarah Johnson", message: "Perfect. What time should I expect the inspector?", time: "11:00 AM", isMe: false },
  { id: 4, sender: "You", message: "The inspection is scheduled for 2 PM. It should take about 2-3 hours.", time: "11:15 AM", isMe: true },
  { id: 5, sender: "Sarah Johnson", message: "Sounds good. I'll make sure the property is accessible.", time: "11:20 AM", isMe: false },
  { id: 6, sender: "Sarah Johnson", message: "Perfect. Let me know if you need access to the property before then.", time: "11:25 AM", isMe: false },
]

function Loading() {
  return null;
}

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const searchParams = useSearchParams();

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Suspense fallback={<Loading />}>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground">Communicate with your transaction parties</p>
        </div>

        <div className="flex-1 bg-background border rounded-lg overflow-hidden flex">
          {/* Conversations List */}
          <div className="w-full md:w-80 border-r flex flex-col">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={cn(
                    "w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors text-left",
                    selectedConversation.id === conv.id && "bg-muted"
                  )}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conv.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{conv.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium truncate">{conv.name}</p>
                      <span className="text-xs text-muted-foreground">{conv.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {conv.transaction}
                    </Badge>
                  </div>
                  {conv.unread > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="hidden md:flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {selectedConversation.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  {selectedConversation.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{selectedConversation.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedConversation.online ? "Online" : "Offline"} - {selectedConversation.transaction}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="text-center">
                <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                  Today
                </span>
              </div>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn("flex", msg.isMe ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[70%] rounded-2xl px-4 py-2",
                      msg.isMe
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-muted rounded-bl-md"
                    )}
                  >
                    <p className="text-sm">{msg.message}</p>
                    <p
                      className={cn(
                        "text-xs mt-1",
                        msg.isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1"
                />
                <Button size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  )
}
