
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation, Plus, Minus, Layers, Search, Crosshair, Map as MapIcon, Route, Compass, Radio } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BusLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'running' | 'delayed' | 'stopped';
  eta: string;
  speed: string;
  direction: number;
}

export default function BusMap({ isAdmin = false }: { isAdmin?: boolean }) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');
  
  const [buses, setBuses] = useState<BusLocation[]>([
    { id: '102', name: 'OMR Route - Adyar', lat: 35, lng: 42, status: 'running', eta: '5 mins', speed: '45 km/h', direction: 45 },
    { id: '205', name: 'OMR Route - T. Nagar', lat: 58, lng: 25, status: 'delayed', eta: '15 mins', speed: '12 km/h', direction: 120 },
    { id: '110', name: 'OMR Route - Tambaram', lat: 42, lng: 68, status: 'running', eta: '8 mins', speed: '38 km/h', direction: 10 },
  ]);

  const [mapType, setMapType] = useState<'default' | 'satellite' | 'terrain'>('default');

  // Simulate movement specifically along the OMR corridor
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => {
        // Create a slight "driving" effect along a diagonal path
        const driftLat = (Math.random() - 0.45) * 0.6;
        const driftLng = (Math.random() - 0.45) * 0.6;
        
        return {
          ...bus,
          lat: Math.max(15, Math.min(85, bus.lat + driftLat)),
          lng: Math.max(15, Math.min(85, bus.lng + driftLng)),
          direction: Math.random() * 360,
          speed: bus.status === 'running' 
            ? `${Math.floor(35 + Math.random() * 15)} km/h` 
            : `${Math.floor(5 + Math.random() * 10)} km/h`
        };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[600px] bg-slate-100 rounded-2xl border-4 border-white shadow-2xl overflow-hidden group">
      
      {/* Live Chennai Road Map Background */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'opacity-90'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai Live Location Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Realistic Route Path Overlay (OMR Corridor) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="12" 
          strokeLinecap="round" 
          className="drop-shadow-lg"
        />
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeDasharray="15 10"
        />
      </svg>

      {/* HUD System Overlay for Tech Feel */}
      <div className="absolute inset-0 bg-[radial-gradient(#0000000a_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none opacity-30" />

      {/* Google Maps Style Navigation Bar */}
      <div className="absolute top-6 left-6 right-6 md:right-auto md:w-96 z-30">
        <Card className="flex items-center p-1.5 shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-primary">
            <Route className="h-5 w-5" />
          </Button>
          <Input 
            placeholder="Tracking Sathyabama OMR Routes..." 
            className="border-0 focus-visible:ring-0 h-10 bg-transparent text-sm font-medium"
          />
          <div className="w-px h-8 bg-slate-200 mx-2" />
          <Button variant="ghost" size="icon" className="h-10 w-10 text-primary bg-primary/5 hover:bg-primary/10">
            <Search className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Live Map Controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 z-30">
        <Card className="flex flex-col shadow-2xl border-0 bg-white/95 backdrop-blur-md overflow-hidden ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-12 w-12 border-b rounded-none hover:bg-slate-50">
            <Plus className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-none hover:bg-slate-50">
            <Minus className="h-5 w-5" />
          </Button>
        </Card>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-12 w-12 text-primary hover:bg-primary/5">
            <Crosshair className="h-5 w-5" />
          </Button>
        </Card>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-12 w-12 ${mapType === 'satellite' ? 'text-primary' : 'text-slate-500'}`}
            onClick={() => setMapType(mapType === 'satellite' ? 'default' : 'satellite')}
          >
            <MapIcon className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Main Campus Landmark */}
      <div className="absolute bottom-[20%] right-[30%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-primary/20 animate-ping absolute inset-0" />
          <div className="w-8 h-8 rounded-full bg-white border-4 border-primary shadow-2xl relative z-10 flex items-center justify-center">
             <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
        <Card className="mt-2 px-3 py-1 bg-primary text-white text-[11px] font-bold shadow-xl border-0 tracking-wide uppercase">
          Sathyabama University
        </Card>
      </div>

      {/* Junction Markers */}
      <div className="absolute top-[30%] left-[40%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-lg group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[10px] bg-white/95 backdrop-blur-sm border shadow-md font-semibold text-slate-700">Sholinganallur Junction</Badge>
      </div>

      <div className="absolute bottom-[40%] left-[15%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-slate-400 shadow-md" />
        <Badge variant="secondary" className="mt-1 text-[9px] bg-white/80 backdrop-blur-sm border shadow-sm text-slate-500">Siruseri IT Park</Badge>
      </div>

      {/* Dynamic Bus Markers */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-[4000ms] ease-linear cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          {/* Movement Indicator */}
          <div 
            className="absolute -inset-4 rounded-full border-2 border-primary/10 animate-pulse pointer-events-none"
            style={{ transform: `rotate(${bus.direction}deg)` }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-primary/50" />
          </div>
          
          <div className={`
            relative p-3 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition-all
            ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'} 
            text-white hover:scale-125 hover:z-40 group-hover:ring-8 group-hover:ring-white/50
          `}>
            <Bus className="w-6 h-6" />
            {bus.status === 'running' && (
              <span className="absolute inset-0 rounded-2xl bg-white animate-ping opacity-30" />
            )}
          </div>
          
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-5 p-4 w-60 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-2xl ring-1 ring-black/10 bg-white/98 backdrop-blur-md">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <div>
                  <p className="text-xs font-black text-slate-900 leading-none mb-1">{bus.name}</p>
                  <p className="text-[10px] text-muted-foreground">Vehicle ID: {bus.id}</p>
                </div>
                <Badge className={`text-[9px] px-1.5 h-5 font-bold ${bus.status === 'running' ? 'bg-green-500' : 'bg-destructive'}`}>
                  {bus.status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Velocity</p>
                  <p className="text-sm font-black text-slate-800">{bus.speed}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Est. Arrival</p>
                  <p className="text-sm font-black text-primary">{bus.eta}</p>
                </div>
              </div>
              
              <Button size="sm" className="w-full h-8 text-[11px] font-bold bg-primary/10 text-primary border-primary/20 border hover:bg-primary/20">
                View On-Board Status
              </Button>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white/98" />
          </Card>
        </div>
      ))}

      {/* Floating System Status Bar */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20">
        <Card className="px-8 py-3 bg-slate-900/95 backdrop-blur-xl text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-0 flex items-center gap-6 ring-1 ring-white/20 rounded-full">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
             <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white/90">Live GPS Corridor</span>
          </div>
          <div className="w-px h-6 bg-white/20" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-tighter">Current Sector</span>
            <span className="text-[11px] font-black text-primary uppercase">OMR / Chennai Central</span>
          </div>
        </Card>
      </div>

      {/* Map Legend & Tech Details */}
      <div className="absolute bottom-6 left-6 z-30">
        <Card className="p-3 bg-white/90 backdrop-blur-sm border-0 shadow-xl ring-1 ring-black/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-[10px] font-bold text-slate-600">Active Fleet (24)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive" />
            <span className="text-[10px] font-bold text-slate-600">Incident Reported (1)</span>
          </div>
        </Card>
      </div>

      <div className="absolute bottom-6 right-6 flex flex-col items-end gap-2 z-30">
        <div className="text-[10px] font-black text-white bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full uppercase tracking-widest shadow-2xl border border-white/10">
          Chennai Metropolitan GPS: ACTIVE
        </div>
        <div className="text-[9px] font-bold text-slate-700 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-md border shadow-sm">
          ©2024 UniTrack | OMR Transit Network
        </div>
      </div>

      {/* Map Boundary Edge Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.1)] rounded-2xl" />
    </div>
  );
}
