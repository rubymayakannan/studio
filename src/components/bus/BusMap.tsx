
"use client"

import { useEffect, useState } from 'react';
import { MapPin, Bus, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BusLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'running' | 'delayed' | 'stopped';
  eta: string;
}

export default function BusMap({ isAdmin = false }: { isAdmin?: boolean }) {
  const [buses, setBuses] = useState<BusLocation[]>([
    { id: '1', name: 'Bus 102 - Route A', lat: 30, lng: 40, status: 'running', eta: '5 mins' },
    { id: '2', name: 'Bus 205 - Route B', lat: 60, lng: 20, status: 'delayed', eta: '15 mins' },
    { id: '3', name: 'Bus 110 - Route C', lat: 45, lng: 70, status: 'running', eta: '8 mins' },
  ]);

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => ({
        ...bus,
        lat: bus.lat + (Math.random() - 0.5) * 2,
        lng: bus.lng + (Math.random() - 0.5) * 2,
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] bg-slate-100 rounded-xl border overflow-hidden">
      {/* Mock Map Background */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-10 pointer-events-none">
        {Array.from({ length: 144 }).map((_, i) => (
          <div key={i} className="border border-slate-400" />
        ))}
      </div>
      
      {/* City Stops (Mock) */}
      <div className="absolute top-[20%] left-[30%] flex flex-col items-center">
        <MapPin className="text-slate-400 w-5 h-5" />
        <span className="text-[10px] font-semibold text-slate-500">Central Station</span>
      </div>
      <div className="absolute bottom-[30%] right-[20%] flex flex-col items-center">
        <MapPin className="text-slate-400 w-5 h-5" />
        <span className="text-[10px] font-semibold text-slate-500">College Gate</span>
      </div>

      {/* Dynamic Bus Markers */}
      {buses.map(bus => (
        <div 
          key={bus.id} 
          className="absolute transition-all duration-1000 ease-in-out cursor-pointer group"
          style={{ top: `${bus.lat}%`, left: `${bus.lng}%` }}
        >
          <div className={`p-2 rounded-full shadow-lg ${
            bus.status === 'running' ? 'bg-primary' : 'bg-destructive'
          } text-white animate-bounce-subtle`}>
            <Bus className="w-4 h-4" />
          </div>
          
          <Card className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 w-32 hidden group-hover:block z-20">
            <p className="text-[10px] font-bold truncate">{bus.name}</p>
            <div className="flex justify-between items-center mt-1">
              <Badge variant={bus.status === 'running' ? 'default' : 'destructive'} className="text-[8px] h-4">
                {bus.status}
              </Badge>
              <span className="text-[8px] font-medium text-muted-foreground">{bus.eta}</span>
            </div>
          </Card>
        </div>
      ))}

      {/* Legend / Overlay */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-2 z-10">
        <Card className="p-3 bg-white/90 backdrop-blur shadow-sm border flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-[10px] font-medium">Running</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-[10px] font-medium">Delayed</span>
          </div>
        </Card>
      </div>
      
      {!isAdmin && (
        <Card className="absolute top-4 right-4 p-3 bg-primary text-white shadow-lg animate-pulse">
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4" />
            <span className="text-xs font-bold">Your Bus: 5 mins away</span>
          </div>
        </Card>
      )}
    </div>
  );
}
