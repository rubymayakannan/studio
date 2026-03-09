
"use client"

import { MapPin, Users, LayoutDashboard, AlertTriangle, TrendingUp, Settings, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BusMap from '@/components/bus/BusMap';
import IncidentCenter from '@/components/bus/IncidentCenter';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AdminDashboard() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'app-logo');
  const chartData = [
    { name: 'Mon', trips: 45 },
    { name: 'Tue', trips: 52 },
    { name: 'Wed', trips: 48 },
    { name: 'Thu', trips: 61 },
    { name: 'Fri', trips: 55 },
    { name: 'Sat', trips: 20 },
    { name: 'Sun', trips: 15 },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Side-Nav Mock for Admin */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-white border-r hidden lg:flex flex-col shrink-0">
          <div className="p-6 border-b flex items-center gap-2">
            {logoImage && (
              <Image 
                src={logoImage.imageUrl} 
                alt="Logo" 
                width={24} 
                height={24} 
                className="rounded-sm"
                data-ai-hint={logoImage.imageHint}
              />
            )}
            <span className="font-headline font-bold text-xl text-primary">UniTrack</span>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start text-primary bg-primary/5">
              <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <MapPin className="w-4 h-4 mr-2" /> Route Manager
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="w-4 h-4 mr-2" /> Student Database
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" /> Institution Settings
            </Button>
          </nav>
          <div className="p-4 border-t">
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/5">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Fleet Overview</h1>
              <p className="text-muted-foreground">Real-time status of all active bus routes across campus.</p>
            </div>
            <div className="flex items-center gap-4">
              <Card className="px-4 py-2 flex items-center gap-2 border shadow-sm">
                <span className="text-sm font-medium">System Status:</span>
                <Badge className="bg-green-500">Optimal</Badge>
              </Card>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <Badge variant="secondary">+12%</Badge>
              </div>
              <p className="text-xs text-muted-foreground font-medium">Active Buses</p>
              <h3 className="text-2xl font-bold">24 / 28</h3>
            </Card>
            <Card className="p-4 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                  <Users className="w-5 h-5" />
                </div>
                <Badge variant="secondary">94%</Badge>
              </div>
              <p className="text-xs text-muted-foreground font-medium">Average Occupancy</p>
              <h3 className="text-2xl font-bold">842 Students</h3>
            </Card>
            <Card className="p-4 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-destructive/10 rounded-lg text-destructive">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <Badge variant="destructive">Critical</Badge>
              </div>
              <p className="text-xs text-muted-foreground font-medium">Active Alerts</p>
              <h3 className="text-2xl font-bold">1 Alert</h3>
            </Card>
            <Card className="p-4 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <Badge variant="outline">2.4m avg</Badge>
              </div>
              <p className="text-xs text-muted-foreground font-medium">On-Time Performance</p>
              <h3 className="text-2xl font-bold">88%</h3>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className="overflow-hidden shadow-sm">
                <CardHeader>
                  <CardTitle>Global Fleet Tracking</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <BusMap isAdmin />
                </CardContent>
              </Card>

              <IncidentCenter />
            </div>

            <div className="space-y-8">
              <Card className="shadow-sm border">
                <CardHeader>
                  <CardTitle>Daily Trips Volume</CardTitle>
                  <CardDescription>Bus usage across the current week</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px] w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="trips" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorTrips)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-sm border">
                <CardHeader>
                  <CardTitle>Route Utilization</CardTitle>
                  <CardDescription>Average load per major route</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Route A (City Center)</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2 bg-slate-100" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Route B (Marina)</span>
                      <span>68%</span>
                    </div>
                    <Progress value={68} className="h-2 bg-slate-100" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Route C (Mount Road)</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} className="h-2 bg-slate-100" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
