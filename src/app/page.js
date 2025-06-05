"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, RefreshCw, Package, Truck, MapPin, Users, Activity, TrendingUp } from "lucide-react";

// Mock data
const orders = [
  {
    id: 1001,
    customer: { name: "John Smith", phone: "+1 (555) 123-4567" },
    dispensary: { name: "Green Valley Dispensary", address: "123 Main St, Manhattan, NY 10001" },
    borough: "Manhattan",
    status: "PLACED",
    total: 89.99,
    items: 3
  },
  {
    id: 1002,
    customer: { name: "Sarah Johnson", phone: "+1 (555) 234-5678" },
    dispensary: { name: "Brooklyn Wellness", address: "456 Oak Ave, Brooklyn, NY 11201" },
    borough: "Brooklyn",
    status: "DISPATCHED",
    total: 125.50,
    items: 2
  },
  {
    id: 1003,
    customer: { name: "Mike Chen", phone: "+1 (555) 345-6789" },
    dispensary: { name: "Queens Cannabis Co.", address: "789 Pine Rd, Queens, NY 11354" },
    borough: "Queens",
    status: "DELIVERED",
    total: 67.25,
    items: 1
  },
  {
    id: 1004,
    customer: { name: "Emma Wilson", phone: "+1 (555) 456-7890" },
    dispensary: { name: "Bronx Green", address: "321 Cedar St, Bronx, NY 10451" },
    borough: "Bronx",
    status: "PLACED",
    total: 203.75,
    items: 5
  }
];

const boroughs = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"];
const orderStatuses = ["PLACED", "DISPATCHED", "DELIVERED", "CANCELLED"];

export default function AdminDashboard() {
  const [selectedBorough, setSelectedBorough] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [orderList, setOrderList] = useState(orders);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredOrders = orderList.filter(order => {
    const matchesBorough = selectedBorough === "ALL" || order.borough === selectedBorough;
    const matchesSearch = searchTerm === "" || 
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.id.toString().includes(searchTerm) ||
      order.dispensary.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBorough && matchesSearch;
  });

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrderList(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PLACED": return "bg-amber-100 text-amber-800 border-amber-200";
      case "DISPATCHED": return "bg-blue-100 text-blue-800 border-blue-200";
      case "DELIVERED": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "CANCELLED": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PLACED": return <Package className="h-3 w-3" />;
      case "DISPATCHED": return <Truck className="h-3 w-3" />;
      case "DELIVERED": return <MapPin className="h-3 w-3" />;
      default: return null;
    }
  };

  const stats = {
    total: orderList.length,
    placed: orderList.filter(o => o.status === "PLACED").length,
    dispatched: orderList.filter(o => o.status === "DISPATCHED").length,
    delivered: orderList.filter(o => o.status === "DELIVERED").length,
    revenue: orderList.reduce((sum, order) => sum + order.total, 0)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Activity className="h-4 w-4 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Delivery Dashboard
                </h1>
                <p className="text-sm text-gray-500">Real-time order management</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={handleRefresh} 
              disabled={isRefreshing}
              className="bg-white/80 hover:bg-white border-gray-200 shadow-sm"
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Package className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Placed</p>
                  <p className="text-3xl font-bold text-amber-600">{stats.placed}</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <Package className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Dispatched</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.dispatched}</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Truck className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivered</p>
                  <p className="text-3xl font-bold text-emerald-600">{stats.delivered}</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue</p>
                  <p className="text-3xl font-bold text-green-600">${stats.revenue.toFixed(0)}</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100/50 px-8 py-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <CardTitle className="text-xl font-semibold text-gray-900">Order Management</CardTitle>
                <CardDescription className="text-gray-600 mt-1">
                  {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"} found
                </CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search orders, customers, or dispensaries..."
                    className="pl-11 h-11 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedBorough} onValueChange={setSelectedBorough}>
                  <SelectTrigger className="w-full sm:w-48 h-11 bg-white border-gray-200">
                    <div className="flex items-center">
                      <Filter className="mr-2 h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="All Boroughs" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Boroughs</SelectItem>
                    {boroughs.map(borough => (
                      <SelectItem key={borough} value={borough}>
                        {borough}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50/80">
                  <tr className="border-b border-gray-200">
                    <th className="font-semibold text-gray-700 px-6 py-4 text-left">Order</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Customer</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Dispensary</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Location</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Items</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Total</th>
                    <th className="font-semibold text-gray-700 py-4 text-left">Status</th>
                    <th className="font-semibold text-gray-700 text-right pr-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order, index) => (
                      <tr 
                        key={order.id} 
                        className={`hover:bg-blue-50/50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                      >
                        <td className="px-6 py-4">
                          <div className="font-mono text-sm font-semibold text-gray-900">
                            #{order.id}
                          </div>
                        </td>
                        <td className="py-4">
                          <div className="space-y-1">
                            <div className="font-semibold text-gray-900">{order.customer.name}</div>
                            <div className="text-sm text-gray-500 font-mono">{order.customer.phone}</div>
                          </div>
                        </td>
                        <td className="py-4">
                          <div className="space-y-1 max-w-xs">
                            <div className="font-semibold text-gray-900">{order.dispensary.name}</div>
                            <div className="text-sm text-gray-500 truncate">{order.dispensary.address}</div>
                          </div>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="font-medium text-gray-700">{order.borough}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center space-x-2">
                            <Package className="h-4 w-4 text-gray-400" />
                            <span className="font-medium text-gray-700">{order.items}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="font-semibold text-gray-900">${order.total}</span>
                        </td>
                        <td className="py-4">
                          <Badge className={`${getStatusColor(order.status)} border font-medium flex items-center space-x-1 w-fit`}>
                            {getStatusIcon(order.status)}
                            <span>{order.status}</span>
                          </Badge>
                        </td>
                        <td className="text-right space-x-2 pr-6 py-4">
                          {order.status === "PLACED" && (
                            <Button
                              size="sm"
                              onClick={() => handleStatusUpdate(order.id, "DISPATCHED")}
                              className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                            >
                              <Truck className="h-4 w-4 mr-1" />
                              Dispatch
                            </Button>
                          )}
                          {order.status === "DISPATCHED" && (
                            <Button
                              size="sm"
                              onClick={() => handleStatusUpdate(order.id, "DELIVERED")}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                            >
                              <MapPin className="h-4 w-4 mr-1" />
                              Delivered
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="h-32 text-center">
                        <div className="flex flex-col items-center space-y-3">
                          <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <Package className="h-6 w-6 text-gray-400" />
                          </div>
                          <div className="text-gray-500 font-medium">No orders found</div>
                          <div className="text-sm text-gray-400">Try adjusting your search or filters</div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Route Optimization */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100/50 px-8 py-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-semibold text-gray-900">Route Optimization</CardTitle>
                <CardDescription className="text-gray-600 mt-1">
                  Optimized delivery routes for active orders
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-center justify-center h-32 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border-2 border-dashed border-purple-200">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">Route optimization coming soon</p>
                <p className="text-sm text-gray-500">Advanced routing algorithms in development</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}