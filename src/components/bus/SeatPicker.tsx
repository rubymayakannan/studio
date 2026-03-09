
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Armchair, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function SeatPicker() {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [bookedSeats] = useState<number[]>([1, 5, 8, 12, 13, 22, 25]);

  const rows = 10;
  const cols = 4; // 2 on left, 2 on right

  const handleBooking = () => {
    if (selectedSeat) {
      toast({
        title: "Seat Reserved!",
        description: `Seat ${selectedSeat} has been successfully reserved for your trip.`,
      });
      setSelectedSeat(null);
    }
  };

  return (
    <Card className="w-full shadow-sm border">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-xl">Bus #102 Allotment</CardTitle>
            <CardDescription>Select a seat to reserve for your upcoming trip</CardDescription>
          </div>
          <Badge variant="outline" className="h-fit">33/40 Available</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-8 py-4">
          <div className="grid grid-cols-4 gap-4 max-w-xs bg-slate-50 p-6 rounded-3xl border-2 border-slate-200">
            {/* Steering Wheel Area */}
            <div className="col-span-4 flex justify-end mb-4 border-b pb-4">
               <div className="w-8 h-8 rounded-full border-4 border-slate-300" />
            </div>

            {Array.from({ length: rows * cols }).map((_, i) => {
              const seatNum = i + 1;
              const isBooked = bookedSeats.includes(seatNum);
              const isSelected = selectedSeat === seatNum;
              
              // Add aisle space after 2 columns
              const isAisle = (i % 4 === 2);

              return (
                <div key={i} className={`flex ${isAisle ? 'ml-6' : ''}`}>
                  <button
                    disabled={isBooked}
                    onClick={() => setSelectedSeat(seatNum)}
                    className={`
                      w-10 h-10 rounded-lg flex items-center justify-center transition-all
                      ${isBooked ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 
                        isSelected ? 'bg-secondary text-white scale-110 shadow-lg' : 
                        'bg-white border-2 border-primary/20 text-primary hover:border-primary hover:bg-primary/5'}
                    `}
                  >
                    <Armchair className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-white border-2 border-primary/20" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-slate-200" />
              <span>Booked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-secondary" />
              <span>Selected</span>
            </div>
          </div>

          <Button 
            className="w-full max-w-xs bg-secondary hover:bg-secondary/90" 
            disabled={!selectedSeat}
            onClick={handleBooking}
          >
            {selectedSeat ? `Confirm Seat ${selectedSeat}` : 'Select a Seat'}
            {selectedSeat && <CheckCircle2 className="ml-2 h-4 w-4" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
