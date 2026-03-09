
"use client"

import { MapPin, Navigation, Clock, ShieldCheck, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BusMap from '@/components/bus/BusMap';
import SeatPicker from '@/components/bus/SeatPicker';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function StudentDashboard() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'app-logo');

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
          {logoImage && (
            <Image 
              src={logoImage.imageUrl} 
              alt="Logo" 
              width={32} 
              height={32} 
              className="rounded-md"
              data-ai-hint={logoImage.imageHint}
            />
          )}
          <h1 className="text-xl font-headline font-bold text-primary">UniTrack</h1>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="hidden sm:flex border-primary text-primary font-bold">
            Sathyabama University
          </Badge>
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border">
            <User className="w-6 h-6 text-slate-400" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 mt-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Map Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden shadow-sm border">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-primary" /> Live Tracking
                  </CardTitle>
                  <Badge className="bg-green-500">Active</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <BusMap />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="p-4 flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Arrival ETA</p>
                  <p className="text-lg font-bold">5 mins</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-secondary/10 rounded-full">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Next Stop</p>
                  <p className="text-lg font-bold">Main Gate</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-green-100 rounded-full">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Safety Status</p>
                  <p className="text-lg font-bold">Normal</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Side Panel: Seats and Info */}
          <div className="space-y-6">
             <SeatPicker />

             <Card className="shadow-sm border">
               <CardHeader>
                 <CardTitle className="text-lg">Route Details</CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                       <div className="flex flex-col items-center">
                         <div className="w-3 h-3 rounded-full bg-primary" />
                         <div className="w-0.5 h-full bg-slate-200" />
                       </div>
                       <div className="pb-4">
                         <p className="text-sm font-bold">City Center Mall</p>
                         <p className="text-xs text-muted-foreground">Departure: 07:45 AM</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex flex-col items-center">
                         <div className="w-3 h-3 rounded-full bg-slate-400" />
                         <div className="w-0.5 h-full bg-slate-200" />
                       </div>
                       <div className="pb-4">
                         <p className="text-sm font-bold">Marina Beach</p>
                         <p className="text-xs text-muted-foreground">Arrival: 08:10 AM</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex flex-col items-center">
                         <div className="w-3 h-3 rounded-full bg-secondary" />
                       </div>
                       <div>
                         <p className="text-sm font-bold">University Campus</p>
                         <p className="text-xs text-muted-foreground">Expected: 08:45 AM</p>
                       </div>
                    </div>
                  </div>
               </CardContent>
             </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
