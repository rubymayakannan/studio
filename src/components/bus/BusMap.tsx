
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation, Plus, Minus, Layers, Search, Crosshair, Compass, Radio, Info } from 'lucide-react';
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
        const driftLat = (Math.random() - 0.5) * 0.4;
        const driftLng = (Math.random() - 0.5) * 0.4;
        
        return {
          ...bus,
          lat: Math.max(15, Math.min(85, bus.lat + driftLat)),
          lng: Math.max(15, Math.min(85, bus.lng + driftLng)),
          direction: (bus.direction + (Math.random() * 20 - 10)) % 360,
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[600px] bg-[#f8f9fa] rounded-3xl border-4 border-white shadow-2xl overflow-hidden group">
      
      {/* Google Maps Background Layer */}
      {mapImage && (
        <div className={`absolute inset-0 transition-all duration-1000 ${mapType === 'satellite' ? 'brightness-75 contrast-125' : 'brightness-100 contrast-100'}`}>
          <Image 
            src={mapImage.imageUrl}
            alt="Chennai OMR Road Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        </div>
      )}

      {/* Visual OMR Route Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="hsl(var(--primary))" 
          strokeWidth="8" 
          strokeLinecap="round" 
        />
        <path 
          d="M 100 500 L 300 400 L 500 300 L 700 200 L 900 100" 
          fill="transparent" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="10 8"
        />
      </svg>

      {/* Google Maps UI: Search Bar */}
      <div className="absolute top-6 left-6 right-6 md:w-[450px] z-30">
        <Card className="flex items-center p-1.5 shadow-xl border-0 bg-white rounded-lg ring-1 ring-black/10">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400">
            <Search className="h-4 w-4" />
          </Button>
          <Input 
            placeholder="Search Sathyabama route or landmark..." 
            className="border-0 focus-visible:ring-0 h-10 bg-transparent text-sm font-normal"
          />
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
            <Radio className="h-4 w-4" />
          </Button>
        </Card>
      </div>

      {/* Google Maps UI: Layer Toggle */}
      <div className="absolute top-20 left-6 z-30">
         <Button 
           onClick={() => setMapType(mapType === 'default' ? 'satellite' : 'default')}
           variant="secondary" 
           className="bg-white shadow-lg border-0 rounded-md px-3 py-1.5 flex items-center gap-2 hover:bg-slate-50"
         >
           <Layers className="w-4 h-4 text-slate-600" />
           <span className="text-[10px] font-bold uppercase text-slate-600 tracking-wide">{mapType === 'default' ? 'Satellite' : 'Road Map'}</span>
         </Button>
      </div>

      {/* Google Maps UI: Side Controls */}
      <div className="absolute bottom-10 right-8 flex flex-col gap-4 z-30">
        <div className="flex flex-col gap-1 bg-white shadow-lg rounded-md p-1">
           <Button variant="ghost" size="icon" className="h-10 w-10 rounded-sm text-slate-600 hover:bg-slate-50">
             <Plus className="h-4 w-4" />
           </Button>
           <div className="h-px bg-slate-100 mx-1.5" />
           <Button variant="ghost" size="icon" className="h-10 w-10 rounded-sm text-slate-600 hover:bg-slate-50">
             <Minus className="h-4 w-4" />
           </Button>
        </div>
        <Button variant="secondary" size="icon" className="h-12 w-12 rounded-full bg-white text-primary shadow-lg border-0 hover:bg-slate-50">
          <Crosshair className="h-5 w-5" />
        </Button>
      </div>

      {/* Live GPS Status Bar */}
      <div className="absolute top-6 right-6 z-20 hidden lg:block">
        <Badge className="px-4 py-1.5 bg-green-500 text-white shadow-lg border-0 rounded-full flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
           <span className="text-[10px] font-bold uppercase tracking-wider">Live GPS Tracking</span>
        </Badge>
      </div>

      {/* Bus Markers */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-[3000ms] ease-linear cursor-pointer group z-20"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          {/* Pulsing Status Ring */}
          <div className={`absolute -inset-4 rounded-full border-2 animate-pulse pointer-events-none ${bus.status === 'running' ? 'border-primary/40' : 'border-destructive/40'}`} />
          
          <div className="relative flex flex-col items-center">
            {/* Directional Pointer */}
            <div 
              className={`absolute -top-2 w-2.5 h-2.5 rotate-45 border-t-2 border-l-2 transition-colors ${bus.status === 'running' ? 'border-primary' : 'border-destructive'}`}
              style={{ transform: `rotate(${bus.direction}deg)` }}
            />
            
            <div className={`
              w-10 h-10 rounded-xl shadow-lg flex items-center justify-center border-2 border-white transition-all
              ${bus.status === 'running' ? 'bg-primary' : 'bg-destructive'}
            `}>
              <Bus className="w-5 h-5 text-white" />
              <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center border border-primary shadow-md">
                <span className="text-[7px] font-bold text-primary">{bus.id}</span>
              </div>
            </div>
          </div>
          
          {/* Navigation Detail Card */}
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 p-4 w-56 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-50 border-0 shadow-2xl rounded-2xl bg-white/95 backdrop-blur-md">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{bus.name}</h4>
                  <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Route {bus.id}</p>
                </div>
                <Badge variant="outline" className="text-[8px] h-5 px-1.5 border-green-500/20 text-green-600 bg-green-50">ACTIVE</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                 <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">
                    <p className="text-[8px] text-slate-400 font-bold mb-0.5">ETA</p>
                    <p className="text-xs font-bold text-primary">{bus.eta}</p>
                 </div>
                 <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">
                    <p className="text-[8px] text-slate-400 font-bold mb-0.5">SPEED</p>
                    <p className="text-xs font-bold text-slate-800">{bus.speed}</p>
                 </div>
              </div>

              <div className="space-y-1.5">
                 <div className="flex justify-between text-[9px] font-bold">
                    <span className="text-slate-500">Occupancy</span>
                    <span className={bus.occupancy > 80 ? 'text-destructive' : 'text-primary'}>{bus.occupancy}%</span>
                 </div>
                 <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${bus.occupancy}%` }} />
                 </div>
              </div>
            </div>
          </Card>
        </div>
      ))}

      {/* Sathyabama Main Campus Marker */}
      <div className="absolute bottom-[25%] right-[25%] z-10">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-primary overflow-hidden">
             <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div className="mt-2 px-3 py-1 bg-white shadow-md rounded-md border border-slate-100">
             <p className="text-[9px] font-bold text-primary uppercase text-center leading-none">Sathyabama</p>
             <p className="text-[7px] text-slate-400 font-bold text-center">Campus Terminal</p>
          </div>
        </div>
      </div>

      {/* Navigation HUD */}
      <div className="absolute bottom-6 left-6 z-30 hidden md:block">
        <Card className="p-4 bg-white shadow-xl border-0 rounded-2xl w-64">
           <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                 <Navigation className="w-5 h-5 text-primary" />
              </div>
              <div>
                 <p className="text-xs font-bold text-slate-900">OMR Corridor Trip</p>
                 <p className="text-[10px] text-muted-foreground font-medium">Tracking Route 102</p>
              </div>
           </div>
           <Button size="sm" className="w-full bg-primary text-white rounded-lg text-[10px] font-bold h-9">
              START NAVIGATION
           </Button>
        </Card>
      </div>

    </div>
  );
}
