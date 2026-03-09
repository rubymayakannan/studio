
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation, Plus, Minus, Layers, Search, Crosshair } from 'lucide-react';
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
}

export default function BusMap({ isAdmin = false }: { isAdmin?: boolean }) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');
  
  const [buses, setBuses] = useState<BusLocation[]>([
    { id: '102', name: 'Route A - Adyar', lat: 35, lng: 42, status: 'running', eta: '5 mins', speed: '45 km/h' },
    { id: '205', name: 'Route B - T. Nagar', lat: 58, lng: 25, status: 'delayed', eta: '15 mins', speed: '12 km/h' },
    { id: '110', name: 'Route C - Tambaram', lat: 42, lng: 68, status: 'running', eta: '8 mins', speed: '38 km/h' },
  ]);

  const [mapType, setMapType] = useState<'default' | 'satellite'>('default');

  // Simulate movement along OMR corridor
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => ({
        ...bus,
        lat: Math.max(10, Math.min(90, bus.lat + (Math.random() - 0.5) * 1.5)),
        lng: Math.max(10, Math.min(90, bus.lng + (Math.random() - 0.5) * 1.5)),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[550px] bg-slate-200 rounded-xl border-2 border-slate-300 overflow-hidden shadow-inner group">
      
      {/* Chennai City Map Background */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-700 ${mapType === 'satellite' ? 'brightness-75' : 'grayscale-[10%] opacity-60'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai City Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* SVG Route Line (Simulating OMR Road Route) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 150 100 Q 300 250 450 400 T 750 600" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="6" 
          strokeLinecap="round" 
          strokeDasharray="12 8"
          className="animate-pulse"
        />
        <path 
          d="M 150 100 Q 300 250 450 400 T 750 600" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
      </svg>

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-[0.05] pointer-events-none">
        {Array.from({ length: 144 }).map((_, i) => (
          <div key={i} className="border border-slate-900" />
        ))}
      </div>

      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 md:right-auto md:w-80 z-20">
        <Card className="flex items-center p-1 shadow-lg border-0 bg-white/95 backdrop-blur">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Layers className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Input 
            placeholder="Search Chennai stops (OMR, Adyar...)" 
            className="border-0 focus-visible:ring-0 h-9 bg-transparent"
          />
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
            <Search className="h-4 w-4" />
          </Button>
        </Card>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <Card className="flex flex-col shadow-lg border-0 bg-white/95 backdrop-blur overflow-hidden">
          <Button variant="ghost" size="icon" className="h-10 w-10 border-b rounded-none">
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-none">
            <Minus className="h-4 w-4" />
          </Button>
        </Card>

        <Card className="shadow-lg border-0 bg-white/95 backdrop-blur">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
            <Crosshair className="h-4 w-4" />
          </Button>
        </Card>
      </div>

      {/* Map Type Toggle */}
      <div className="absolute bottom-4 left-4 z-20">
        <button 
          onClick={() => setMapType(mapType === 'default' ? 'satellite' : 'default')}
          className="w-16 h-16 rounded-lg border-2 border-white shadow-xl overflow-hidden relative group transition-transform hover:scale-105 active:scale-95"
        >
          <Image 
            src={mapType === 'default' ? "https://picsum.photos/seed/chennai-sat-thumb/100/100" : "https://picsum.photos/seed/chennai-road-thumb/100/100"}
            alt="Toggle map type"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          <span className="absolute bottom-1 left-1 right-1 text-[8px] font-bold text-white text-center drop-shadow-md uppercase">
            {mapType === 'default' ? 'Satellite' : 'Roads'}
          </span>
        </button>
      </div>
      
      {/* Chennai Landmarks */}
      <div className="absolute top-[20%] left-[45%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-md group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[9px] bg-white/90 backdrop-blur-sm border shadow-sm">Sholinganallur</Badge>
      </div>

      <div className="absolute bottom-[15%] right-[25%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-5 h-5 rounded-full bg-white border-4 border-primary shadow-lg group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[10px] bg-primary text-white backdrop-blur-sm border-0 shadow-md font-bold">Sathyabama University</Badge>
      </div>

      <div className="absolute top-[60%] left-[15%] flex flex-col items-center group/stop cursor-pointer z-10">
        <div className="w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-md group-hover/stop:scale-125 transition-transform" />
        <Badge variant="secondary" className="mt-1 text-[9px] bg-white/90 backdrop-blur-sm border shadow-sm">Siruseri IT Park</Badge>
      </div>

      {/* Dynamic Bus Markers */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-1000 ease-in-out cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-2 bg-slate-800/20" />
          
          <div className={`
            relative p-2 rounded-xl shadow-2xl transition-all
            ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'} 
            text-white hover:scale-110 hover:z-30 group-hover:ring-4 group-hover:ring-white/50
          `}>
            <Bus className="w-4 h-4" />
            {bus.status === 'running' && (
              <span className="absolute inset-0 rounded-xl bg-primary animate-ping opacity-25" />
            )}
          </div>
          
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 p-3 w-40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-40 border-0 shadow-2xl ring-1 ring-slate-200">
            <div className="space-y-2">
              <div className="flex justify-between items-start border-b pb-1">
                <p className="text-[10px] font-bold truncate leading-none">{bus.name}</p>
                <Badge className="text-[7px] px-1 h-3 leading-none">{bus.id}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-0.5">
                  <p className="text-[8px] text-muted-foreground uppercase font-bold">Status</p>
                  <p className={`text-[9px] font-bold ${bus.status === 'running' ? 'text-green-600' : 'text-destructive'}`}>
                    {bus.status.toUpperCase()}
                  </p>
                </div>
                <div className="space-y-0.5 text-right">
                  <p className="text-[8px] text-muted-foreground uppercase font-bold">Speed</p>
                  <p className="text-[9px] font-bold">{bus.speed}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-lg border">
                <Navigation className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-bold text-primary">ETA: {bus.eta}</span>
              </div>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white" />
          </Card>
        </div>
      ))}

      {/* Floating Status Bar */}
      {!isAdmin && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 w-auto">
          <Card className="px-4 py-2 bg-primary/95 text-white shadow-2xl border-0 flex items-center gap-3 animate-bounce-subtle">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-bold tracking-tight">Bus 102 is currently on OMR Road route</span>
          </Card>
        </div>
      )}

      {/* Legend Overlay */}
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2 z-10">
        <Card className="p-2 bg-white/90 backdrop-blur shadow-lg border-0 flex items-center gap-3">
          <div className="flex items-center gap-1.5 border-r pr-3">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-[9px] font-bold text-slate-700">Online</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
            <span className="text-[9px] font-bold text-slate-700">Delayed</span>
          </div>
        </Card>
        <div className="text-[8px] font-bold text-white/80 uppercase tracking-widest drop-shadow-md bg-black/20 px-2 py-0.5 rounded">
          Chennai City Route | Map Data ©2024 UniTrack
        </div>
      </div>
    </div>
  );
}
