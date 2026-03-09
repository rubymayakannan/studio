
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation, Plus, Minus, Layers, Search, Crosshair, Map as MapIcon, Compass, Radio, Info } from 'lucide-react';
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
  occupancy: number;
}

export default function BusMap({ isAdmin = false }: { isAdmin?: boolean }) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');
  
  const [buses, setBuses] = useState<BusLocation[]>([
    { id: '102', name: 'OMR - Adyar', lat: 35, lng: 42, status: 'running', eta: '5m', speed: '45km/h', direction: 45, occupancy: 85 },
    { id: '205', name: 'OMR - T.Nagar', lat: 58, lng: 25, status: 'delayed', eta: '15m', speed: '12km/h', direction: 120, occupancy: 40 },
    { id: '110', name: 'OMR - Tambaram', lat: 42, lng: 68, status: 'running', eta: '8m', speed: '38km/h', direction: 10, occupancy: 60 },
  ]);

  const [mapType, setMapType] = useState<'default' | 'satellite'>('default');

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => {
        const driftLat = (Math.random() - 0.45) * 0.4;
        const driftLng = (Math.random() - 0.45) * 0.4;
        
        return {
          ...bus,
          lat: Math.max(15, Math.min(85, bus.lat + driftLat)),
          lng: Math.max(15, Math.min(85, bus.lng + driftLng)),
          direction: Math.random() * 360,
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[600px] bg-[#f8f9fa] rounded-3xl border-2 border-slate-100 shadow-xl overflow-hidden">
      
      {/* Map Background with Chalo-style Clean Look */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'opacity-90 grayscale-[0.2]'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai OMR Transit Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Chalo Style Route Path */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="12" 
          strokeLinecap="round" 
        />
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeDasharray="15 10"
        />
      </svg>

      {/* Floating Header - Chalo Search Style */}
      <div className="absolute top-4 left-4 right-4 md:left-6 md:w-[400px] z-30">
        <Card className="flex items-center p-2 shadow-xl border-0 bg-white/95 backdrop-blur-md rounded-2xl ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
            <Search className="h-5 w-5" />
          </Button>
          <Input 
            placeholder="Where are you going?" 
            className="border-0 focus-visible:ring-0 h-10 bg-transparent text-sm font-semibold"
          />
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400">
            <Radio className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Chalo Style Controls */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-4 z-30">
        <div className="flex flex-col gap-2">
           <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl bg-white shadow-lg border-0 hover:bg-slate-50 text-slate-600">
             <Plus className="h-5 w-5" />
           </Button>
           <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl bg-white shadow-lg border-0 hover:bg-slate-50 text-slate-600">
             <Minus className="h-5 w-5" />
           </Button>
        </div>
        <Button variant="secondary" size="icon" className="h-14 w-14 rounded-full bg-primary text-white shadow-2xl border-0 hover:bg-primary/90">
          <Crosshair className="h-6 w-6" />
        </Button>
      </div>

      {/* Live HUD Indicator */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20">
        <Badge className="px-4 py-1.5 bg-green-500 text-white shadow-lg border-0 rounded-full flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
           <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
           <span className="text-[10px] font-black uppercase tracking-widest">Live: OMR Corridor Tracking</span>
        </Badge>
      </div>

      {/* Chalo Style Bus Markers */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-[3000ms] ease-linear cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          {/* Pulsing Status Ring */}
          <div className={`absolute -inset-6 rounded-full border-2 animate-pulse pointer-events-none ${bus.status === 'running' ? 'border-primary/20' : 'border-destructive/20'}`} />
          
          {/* Main Marker Circle */}
          <div className={`
            relative flex flex-col items-center group-hover:scale-110 transition-transform
          `}>
            <div className={`
              w-12 h-12 rounded-full shadow-2xl flex items-center justify-center border-4 border-white transition-colors
              ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'}
            `}>
              <span className="text-white text-xs font-black">{bus.id}</span>
            </div>
            
            {/* ETA Label */}
            <div className="mt-1 bg-white/95 px-2 py-0.5 rounded-full shadow-md border border-slate-100 backdrop-blur-sm">
               <span className="text-[9px] font-black text-primary">{bus.eta}</span>
            </div>
          </div>
          
          {/* Chalo Style Detail Card */}
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 p-4 w-56 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-2xl rounded-2xl bg-white">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-black text-slate-900 leading-tight">{bus.name}</h4>
                  <p className="text-[10px] text-muted-foreground">Towards Sathyabama Univ.</p>
                </div>
                <Badge variant="outline" className="text-[8px] h-5 border-primary/20 text-primary">Live</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-xl">
                 <div className="text-center border-r border-slate-200">
                    <p className="text-[8px] uppercase text-slate-400 font-bold">ETA</p>
                    <p className="text-sm font-black text-primary">{bus.eta}</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[8px] uppercase text-slate-400 font-bold">Speed</p>
                    <p className="text-sm font-black text-slate-800">{bus.speed}</p>
                 </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                 <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${bus.occupancy}%` }} />
                 </div>
                 <span className="text-[9px] font-bold text-slate-500">{bus.occupancy}% full</span>
              </div>
            </div>
          </Card>
        </div>
      ))}

      {/* Sathyabama Main Marker */}
      <div className="absolute bottom-[25%] right-[25%] z-10">
        <div className="flex flex-col items-center">
          <div className="relative">
             <div className="absolute -inset-4 bg-primary/10 rounded-full animate-ping" />
             <div className="w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border-2 border-primary">
                <MapPin className="w-5 h-5 text-primary" />
             </div>
          </div>
          <Badge className="mt-2 bg-white text-primary border shadow-sm text-[9px] font-black">SATHYABAMA UNIV</Badge>
        </div>
      </div>

      {/* Bottom Information Card (Chalo Trip style) */}
      <div className="absolute bottom-6 left-6 z-30 hidden md:block">
        <Card className="p-4 bg-white/95 backdrop-blur-md shadow-2xl border-0 rounded-2xl w-64 ring-1 ring-black/5">
           <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                 <Bus className="w-5 h-5 text-primary" />
              </div>
              <div>
                 <p className="text-xs font-black text-slate-900">Your Regular Route</p>
                 <p className="text-[10px] text-muted-foreground">Route 102 - City Corridor</p>
              </div>
           </div>
           <Button size="sm" className="w-full bg-primary text-white rounded-xl text-xs font-bold">
              Check Trip Schedule
           </Button>
        </Card>
      </div>

    </div>
  );
}
