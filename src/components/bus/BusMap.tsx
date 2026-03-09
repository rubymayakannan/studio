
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
      
      {/* Live Google Map Background */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'opacity-100'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Live Google Maps Chennai"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Realistic Route Path Overlay (OMR Corridor) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="10" 
          strokeLinecap="round" 
          className="drop-shadow-lg"
        />
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="12 8"
        />
      </svg>

      {/* Google Maps Style Navigation Bar */}
      <div className="absolute top-6 left-6 right-6 md:right-auto md:w-96 z-30">
        <Card className="flex items-center p-1.5 shadow-2xl border-0 bg-white/98 backdrop-blur-md ring-1 ring-black/5 rounded-lg">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-500">
            <MapIcon className="h-5 w-5" />
          </Button>
          <Input 
            placeholder="Search Chennai OMR Transit..." 
            className="border-0 focus-visible:ring-0 h-10 bg-transparent text-sm font-medium"
          />
          <div className="w-px h-8 bg-slate-200 mx-2" />
          <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
            <Search className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Live Map Controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 z-30">
        <Card className="flex flex-col shadow-2xl border-0 bg-white/95 backdrop-blur-md overflow-hidden ring-1 ring-black/5 rounded-lg">
          <Button variant="ghost" size="icon" className="h-12 w-12 border-b rounded-none hover:bg-slate-50">
            <Plus className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-none hover:bg-slate-50">
            <Minus className="h-5 w-5" />
          </Button>
        </Card>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5 rounded-lg">
          <Button variant="ghost" size="icon" className="h-12 w-12 text-blue-500 hover:bg-blue-50">
            <Crosshair className="h-5 w-5" />
          </Button>
        </Card>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-md ring-1 ring-black/5 rounded-lg">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-12 w-12 ${mapType === 'satellite' ? 'text-primary' : 'text-slate-500'}`}
            onClick={() => setMapType(mapType === 'satellite' ? 'default' : 'satellite')}
          >
            <Layers className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Sathyabama Main Campus Marker */}
      <div className="absolute bottom-[20%] right-[30%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-primary/20 animate-ping absolute inset-0" />
          <div className="w-8 h-8 rounded-full bg-white border-4 border-primary shadow-2xl relative z-10 flex items-center justify-center">
             <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
        <Card className="mt-2 px-3 py-1 bg-primary text-white text-[11px] font-bold shadow-xl border-0 tracking-wide uppercase rounded-sm">
          Sathyabama University
        </Card>
      </div>

      {/* Junction Markers */}
      <div className="absolute top-[30%] left-[40%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-lg group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[10px] bg-white border shadow-md font-semibold text-slate-700">Sholinganallur Junction</Badge>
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
            className="absolute -inset-4 rounded-full border-2 border-primary/20 animate-pulse pointer-events-none"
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
          </div>
          
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-5 p-4 w-60 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-2xl ring-1 ring-black/10 bg-white/98 backdrop-blur-md">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <div>
                  <p className="text-xs font-black text-slate-900 leading-none mb-1">{bus.name}</p>
                  <p className="text-[10px] text-muted-foreground">ID: {bus.id}</p>
                </div>
                <Badge className={`text-[9px] px-1.5 h-5 font-bold ${bus.status === 'running' ? 'bg-green-500' : 'bg-destructive'}`}>
                  {bus.status.toUpperCase()}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Speed</p>
                  <p className="text-sm font-black text-slate-800">{bus.speed}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Arrival</p>
                  <p className="text-sm font-black text-primary">{bus.eta}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      ))}

      {/* GPS Status HUD */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20">
        <Card className="px-6 py-2 bg-slate-900/90 backdrop-blur-md text-white shadow-2xl border-0 flex items-center gap-4 ring-1 ring-white/20 rounded-full">
           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
           <span className="text-[11px] font-bold uppercase tracking-widest">Chennai Metropolitan GPS: Live</span>
           <div className="w-px h-4 bg-white/20" />
           <span className="text-[11px] font-medium text-white/70">OMR Corridor Active</span>
        </Card>
      </div>

      <div className="absolute bottom-6 left-6 z-30">
        <div className="text-[10px] font-bold text-slate-700 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md border shadow-sm flex items-center gap-2">
           <Compass className="w-3 h-3 text-primary animate-spin-slow" />
           <span>OMR Transit Network</span>
        </div>
      </div>
    </div>
  );
}
