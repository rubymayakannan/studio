
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation, Plus, Minus, Layers, Search, Crosshair, Map as MapIcon } from 'lucide-react';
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

  // Simulate movement specifically along a "corridor" (diagonal-ish path)
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => {
        // Create a slight "driving" effect
        const driftLat = (Math.random() - 0.4) * 0.8;
        const driftLng = (Math.random() - 0.4) * 0.8;
        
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
      
      {/* Chennai Live Map Background */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'grayscale-[20%] opacity-70'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai Live Location Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Stylized OMR Route Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="40" 
          strokeLinecap="round" 
          className="blur-3xl"
        />
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="10" 
          strokeLinecap="round" 
          strokeDasharray="20 15"
        />
      </svg>

      {/* Grid Overlay for "System" feel */}
      <div className="absolute inset-0 bg-[radial-gradient(#0000001a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-20" />

      {/* Google Maps Style UI Elements */}
      <div className="absolute top-6 left-6 right-6 md:right-auto md:w-96 z-30">
        <Card className="flex items-center p-1.5 shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-primary">
            <Layers className="h-5 w-5" />
          </Button>
          <Input 
            placeholder="Search Chennai stops (OMR, Navallur...)" 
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

      {/* Chennai Landmarks Overlay */}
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

      <div className="absolute top-[30%] left-[40%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-lg group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[10px] bg-white/95 backdrop-blur-sm border shadow-md font-semibold text-slate-700">Sholinganallur Junction</Badge>
      </div>

      <div className="absolute bottom-[40%] left-[15%] flex flex-col items-center group/stop cursor-pointer z-10 opacity-60 hover:opacity-100 transition-opacity">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-slate-400 shadow-md" />
        <Badge variant="secondary" className="mt-1 text-[9px] bg-white/80 backdrop-blur-sm border shadow-sm text-slate-500">Siruseri IT Park</Badge>
      </div>

      {/* Dynamic Bus Markers with Directional Arrows */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-[4000ms] ease-linear cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          {/* Directional Indicator */}
          <div 
            className="absolute -inset-2 rounded-full border border-primary/20 animate-pulse pointer-events-none"
            style={{ transform: `rotate(${bus.direction}deg)` }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-primary/40" />
          </div>
          
          <div className={`
            relative p-2.5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all
            ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'} 
            text-white hover:scale-125 hover:z-40 group-hover:ring-8 group-hover:ring-white/40
          `}>
            <Bus className="w-5 h-5" />
            {bus.status === 'running' && (
              <span className="absolute inset-0 rounded-xl bg-white animate-ping opacity-30" />
            )}
          </div>
          
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 p-4 w-52 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-2xl ring-1 ring-black/5 bg-white/95 backdrop-blur-sm">
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <p className="text-xs font-bold text-slate-900 truncate leading-none">{bus.name}</p>
                <Badge className="text-[9px] px-1.5 h-4 font-mono">{bus.id}</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Status</p>
                  <p className={`text-[10px] font-bold flex items-center gap-1 ${bus.status === 'running' ? 'text-green-600' : 'text-destructive'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${bus.status === 'running' ? 'bg-green-600' : 'bg-destructive'} animate-pulse`} />
                    {bus.status.toUpperCase()}
                  </p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Speed</p>
                  <p className="text-[10px] font-bold text-slate-700">{bus.speed}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between bg-primary/5 p-2 rounded-lg border border-primary/10">
                <div className="flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[11px] font-bold text-primary">ETA</span>
                </div>
                <span className="text-[11px] font-black text-primary">{bus.eta}</span>
              </div>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white/95" />
          </Card>
        </div>
      ))}

      {/* Floating System Status Bar */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20">
        <Card className="px-6 py-2.5 bg-slate-900/90 backdrop-blur-md text-white shadow-2xl border-0 flex items-center gap-4 ring-1 ring-white/10">
          <div className="flex items-center gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
             <span className="text-[11px] font-black uppercase tracking-widest text-white/90">Live Fleet View</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <span className="text-xs font-bold text-white/70">Chennai Metropolitan Route System</span>
        </Card>
      </div>

      {/* Legend & Attribution */}
      <div className="absolute bottom-6 right-6 flex flex-col items-end gap-3 z-30">
        <Card className="p-3 bg-white/95 backdrop-blur-md shadow-2xl border-0 flex items-center gap-4 ring-1 ring-black/5">
          <div className="flex items-center gap-2 pr-4 border-r border-slate-100">
            <div className="w-3 h-3 rounded-full bg-primary shadow-sm shadow-primary/40" />
            <span className="text-[10px] font-bold text-slate-600">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive shadow-sm shadow-destructive/40" />
            <span className="text-[10px] font-bold text-slate-600">Delayed</span>
          </div>
        </Card>
        <div className="flex flex-col items-end gap-1">
          <div className="text-[10px] font-black text-white bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-tighter drop-shadow-lg">
            Sathyabama OMR Campus | 12.9128° N, 80.2271° E
          </div>
          <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest px-2">
            Map Data ©2024 UniTrack Chennai | Real-Time GPS Active
          </div>
        </div>
      </div>

      {/* Map Boundary Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.05)]" />
    </div>
  );
}
