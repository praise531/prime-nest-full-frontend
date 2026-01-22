"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Wallet,
  Bell,
  Settings,
  User,
  LogOut,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  ChevronRight,
  Home,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, current: true },
  { name: "Transactions", href: "/dashboard/transactions", icon: FileText, current: false },
  { name: "Messages", href: "/dashboard/messages", icon: MessageSquare, current: false, badge: 3 },
  { name: "Wallet", href: "/dashboard/wallet", icon: Wallet, current: false },
  { name: "Notifications", href: "/dashboard/notifications", icon: Bell, current: false, badge: 5 },
  { name: "Profile", href: "/dashboard/profile", icon: User, current: false },
  { name: "Settings", href: "/dashboard/settings", icon: Settings, current: false },
]

const stats = [
  { label: "Total Balance", value: "$124,500.00", change: "+12.5%", positive: true },
  { label: "Active Transactions", value: "8", change: "+2", positive: true },
  { label: "Completed Deals", value: "23", change: "+5 this month", positive: true },
  { label: "Pending Actions", value: "3", change: "Requires attention", positive: false },
]

const recentTransactions = [
  {
    id: "TXN-001",
    property: "123 Oak Street, Austin TX",
    amount: "$485,000",
    status: "In Progress",
    statusColor: "text-blue-600 bg-blue-100",
    date: "Jan 15, 2024",
  },
  {
    id: "TXN-002",
    property: "456 Maple Ave, Denver CO",
    amount: "$320,000",
    status: "Pending Approval",
    statusColor: "text-amber-600 bg-amber-100",
    date: "Jan 12, 2024",
  },
  {
    id: "TXN-003",
    property: "789 Pine Rd, Seattle WA",
    amount: "$575,000",
    status: "Completed",
    statusColor: "text-green-600 bg-green-100",
    date: "Jan 10, 2024",
  },
  {
    id: "TXN-004",
    property: "321 Elm Blvd, Miami FL",
    amount: "$425,000",
    status: "In Escrow",
    statusColor: "text-teal-600 bg-teal-100",
    date: "Jan 8, 2024",
  },
]

const quickActions = [
  { label: "New Transaction", icon: Plus, href: "/dashboard/transactions/new" },
  { label: "View Messages", icon: MessageSquare, href: "/dashboard/messages" },
  { label: "Add Funds", icon: Wallet, href: "/dashboard/wallet" },
  { label: "Get Help", icon: AlertCircle, href: "/contact" },
]

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-64 bg-slate-900 z-50 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-slate-700">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <path d="M16 6L6 14V26H12V18H20V26H26V14L16 6Z" fill="white" />
                </svg>
              </div>
              Prime Nest
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.current
                    ? "bg-teal-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-medium bg-red-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-slate-700">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium truncate">John Doe</div>
                <div className="text-slate-400 text-sm truncate">john@example.com</div>
              </div>
            </div>
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors mt-2"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 -ml-2"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="w-6 h-6 text-slate-600" />
              </button>
              <div className="hidden sm:flex items-center text-sm text-slate-500">
                <Link href="/" className="hover:text-teal-600">
                  <Home className="w-4 h-4" />
                </Link>
                <ChevronRight className="w-4 h-4 mx-2" />
                <span className="text-slate-900 font-medium">Dashboard</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="hidden sm:flex border-slate-300 text-slate-700 bg-transparent">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <span className="ml-2 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">5</span>
              </Button>
              <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Transaction
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
              Welcome back, John!
            </h1>
            <p className="text-slate-600">
              Here&apos;s what&apos;s happening with your transactions today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label} className="bg-white border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-500 text-sm">{stat.label}</span>
                    {stat.positive ? (
                      <ArrowUpRight className="w-5 h-5 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-amber-500" />
                    )}
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1">
                    {stat.value}
                  </div>
                  <div
                    className={`text-sm ${
                      stat.positive ? "text-green-600" : "text-amber-600"
                    }`}
                  >
                    {stat.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card className="bg-white border-slate-200 mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex flex-col items-center gap-3 p-6 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center text-white">
                      <action.icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{action.label}</span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="bg-white border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
              <Link href="/dashboard/transactions">
                <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 text-slate-500 text-sm font-medium">
                        Transaction ID
                      </th>
                      <th className="text-left py-3 px-4 text-slate-500 text-sm font-medium">
                        Property
                      </th>
                      <th className="text-left py-3 px-4 text-slate-500 text-sm font-medium">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-slate-500 text-sm font-medium">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-slate-500 text-sm font-medium">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((txn) => (
                      <tr key={txn.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-4 px-4">
                          <span className="font-mono text-sm text-slate-900">{txn.id}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-slate-700">{txn.property}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-slate-900">{txn.amount}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${txn.statusColor}`}
                          >
                            {txn.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-slate-500 text-sm">{txn.date}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
