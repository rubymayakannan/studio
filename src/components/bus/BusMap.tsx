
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
    <div className="relative w-full h-[600px] bg-slate-100 rounded-3xl border-4 border-white shadow-2xl overflow-hidden group">
      
      {/* Google Maps Background Layer */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'opacity-80 grayscale-[0.2]'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai OMR Live Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Visual OMR Route Overlay */}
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

      {/* Google Maps UI: Search Bar */}
      <div className="absolute top-6 left-6 right-6 md:w-[450px] z-30">
        <Card className="flex items-center p-1.5 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl ring-1 ring-black/5">
          <Button variant="ghost" size="icon" className="h-11 w-11 text-slate-500">
            <Search className="h-5 w-5" />
          </Button>
          <Input 
            placeholder="Search Sathyabama route or landmark..." 
            className="border-0 focus-visible:ring-0 h-11 bg-transparent text-base font-medium"
          />
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <Button variant="ghost" size="icon" className="h-11 w-11 text-primary">
            <Radio className="h-5 w-5" />
          </Button>
        </Card>
      </div>

      {/* Google Maps UI: Layer Toggle */}
      <div className="absolute top-24 left-6 z-30">
         <Button 
           onClick={() => setMapType(mapType === 'default' ? 'satellite' : 'default')}
           variant="secondary" 
           className="bg-white/95 backdrop-blur-md shadow-xl border-0 rounded-xl px-4 py-2 flex items-center gap-2 hover:bg-slate-50"
         >
           <Layers className="w-4 h-4" />
           <span className="text-xs font-bold uppercase tracking-tight">{mapType === 'default' ? 'Satellite' : 'Road Map'}</span>
         </Button>
      </div>

      {/* Google Maps UI: Side Controls */}
      <div className="absolute bottom-10 right-8 flex flex-col gap-5 z-30">
        <div className="flex flex-col gap-1 bg-white shadow-2xl rounded-2xl p-1">
           <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-slate-600 hover:bg-slate-50">
             <Plus className="h-5 w-5" />
           </Button>
           <div className="h-px bg-slate-100 mx-2" />
           <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-slate-600 hover:bg-slate-50">
             <Minus className="h-5 w-5" />
           </Button>
        </div>
        <Button variant="secondary" size="icon" className="h-14 w-14 rounded-full bg-white text-primary shadow-2xl border-0 hover:bg-slate-50">
          <Crosshair className="h-6 w-6" />
        </Button>
      </div>

      {/* Live GPS Status Bar */}
      <div className="absolute top-8 right-6 z-20 hidden lg:block">
        <Badge className="px-5 py-2.5 bg-green-500 text-white shadow-2xl border-0 rounded-full flex items-center gap-3 ring-4 ring-green-500/20">
           <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
           <div className="flex flex-col items-start leading-none">
             <span className="text-[10px] font-black uppercase tracking-widest mb-0.5">Live GPS Tracking</span>
             <span className="text-[9px] opacity-90 font-bold">Chennai OMR Network</span>
           </div>
        </Badge>
      </div>

      {/* Bus Markers with Navigation Details */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-[3000ms] ease-linear cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          {/* Pulsing Status Ring */}
          <div className={`absolute -inset-8 rounded-full border-4 animate-pulse pointer-events-none ${bus.status === 'running' ? 'border-primary/20' : 'border-destructive/20'}`} />
          
          {/* Main Marker Circle */}
          <div className={`
            relative flex flex-col items-center group-hover:scale-125 transition-transform duration-500
          `}>
            {/* Directional Pointer */}
            <div 
              className={`absolute -top-3 w-3 h-3 rotate-45 border-t-2 border-l-2 transition-colors ${bus.status === 'running' ? 'border-primary' : 'border-destructive'}`}
              style={{ transform: `rotate(${bus.direction}deg)` }}
            />
            
            <div className={`
              w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white transition-all
              ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'}
            `}>
              <Bus className="w-6 h-6 text-white" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2 border-primary shadow-lg">
                <span className="text-[8px] font-black text-primary">{bus.id}</span>
              </div>
            </div>
            
            {/* Dynamic ETA Tag */}
            <div className="mt-2 bg-white/95 px-3 py-1 rounded-full shadow-2xl border border-slate-100 backdrop-blur-md">
               <span className="text-[10px] font-black text-slate-800 tracking-tighter">{bus.eta} Arrival</span>
            </div>
          </div>
          
          {/* Navigation-style Detail Card */}
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-8 p-5 w-64 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-3xl bg-white/95 backdrop-blur-xl ring-1 ring-black/5">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-black text-slate-900 leading-tight mb-1">{bus.name}</h4>
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Sathyabama Fleet</p>
                </div>
                <Badge variant="outline" className="text-[9px] h-6 border-green-500/20 text-green-600 bg-green-50 font-black">ACTIVE</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <p className="text-[9px] uppercase text-slate-400 font-black mb-1">ETA</p>
                    <p className="text-base font-black text-primary">{bus.eta}</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <p className="text-[9px] uppercase text-slate-400 font-black mb-1">Speed</p>
                    <p className="text-base font-black text-slate-800">{bus.speed}</p>
                 </div>
              </div>

              <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-black">
                    <span className="text-slate-500">Live Occupancy</span>
                    <span className={bus.occupancy > 80 ? 'text-destructive' : 'text-primary'}>{bus.occupancy}%</span>
                 </div>
                 <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${bus.occupancy}%` }} />
                 </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[9px] font-bold text-slate-400">
                 <div className="flex items-center gap-1">
                   <Compass className="w-3 h-3" />
                   <span>HEADING {Math.round(bus.direction)}°</span>
                 </div>
                 <div className="flex items-center gap-1">
                   <Navigation className="w-3 h-3" />
                   <span>OMR TRACKER</span>
                 </div>
              </div>
            </div>
          </Card>
        </div>
      ))}

      {/* Sathyabama Main Campus Marker */}
      <div className="absolute bottom-[25%] right-[25%] z-10">
        <div className="flex flex-col items-center">
          <div className="relative">
             <div className="absolute -inset-8 bg-primary/10 rounded-full animate-ping" />
             <div className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-primary overflow-hidden">
                <MapPin className="w-7 h-7 text-primary" />
             </div>
          </div>
          <Card className="mt-3 px-4 py-2 bg-white/95 backdrop-blur-md border-0 shadow-2xl rounded-2xl">
             <p className="text-[10px] font-black text-primary uppercase tracking-wider">Sathyabama University</p>
             <p className="text-[8px] text-slate-400 font-bold text-center">Main Campus Terminal</p>
          </Card>
        </div>
      </div>

      {/* Bottom Info HUD (Google Maps Navigation Style) */}
      <div className="absolute bottom-8 left-8 z-30 hidden md:block">
        <Card className="p-5 bg-white/95 backdrop-blur-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-0 rounded-3xl w-72 ring-1 ring-black/5">
           <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                 <Navigation className="w-6 h-6 text-primary" />
              </div>
              <div className="leading-tight">
                 <p className="text-xs font-black text-slate-900">OMR Corridor Trip</p>
                 <p className="text-[10px] text-muted-foreground font-bold">Route 102 - Live Tracking</p>
              </div>
           </div>
           <div className="flex gap-2">
              <Button size="sm" className="flex-1 bg-primary text-white rounded-xl text-[10px] font-black py-5 shadow-lg shadow-primary/20">
                 START NAVIGATION
              </Button>
              <Button size="sm" variant="outline" className="h-10 w-10 rounded-xl p-0 border-slate-200">
                 <Info className="w-4 h-4 text-slate-400" />
              </Button>
           </div>
        </Card>
      </div>

    </div>
  );
}
