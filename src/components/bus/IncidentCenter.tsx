
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Send, Loader2, Share2, Users, School, UserRound } from 'lucide-react';
import { adminIncidentSummaryAndCommunication, AdminIncidentSummaryAndCommunicationOutput } from '@/ai/flows/admin-incident-summary-and-communication';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function IncidentCenter() {
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AdminIncidentSummaryAndCommunicationOutput | null>(null);

  const activeIncidents = [
    {
      id: 'inc-1',
      type: 'Significant Delay',
      busId: 'BUS-102',
      location: 'Old Mahabalipuram Road (OMR)',
      status: 'critical',
      timestamp: new Date().toISOString(),
      driver: 'Ramesh Kumar',
      route: 'Route A - City to Sathyabama University'
    }
  ];

  const handleAnalyze = async (incident: typeof activeIncidents[0]) => {
    setLoading(true);
    try {
      const result = await adminIncidentSummaryAndCommunication({
        incidentType: incident.type,
        busId: incident.busId,
        driverName: incident.driver,
        location: incident.location,
        timestamp: incident.timestamp,
        telemetryData: "Sudden deceleration detected at 8:45 AM. Vehicle stationary for 12 minutes. Engine diagnostics show overheating.",
        contextualData: "Heavy traffic due to morning peak hours. Weather: Sunny, 32°C.",
        affectedStudents: ["STU001", "STU002", "STU005", "STU012"],
        routeDetails: incident.route
      });
      setAiResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-bold">Incident Control Center</h2>
        <Badge variant="destructive" className="animate-pulse-red px-4 py-1">
          {activeIncidents.length} Active Alert
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          {activeIncidents.map(inc => (
            <Card key={inc.id} className="border-l-4 border-l-destructive shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-destructive" />
                    <CardTitle className="text-lg">{inc.type}</CardTitle>
                  </div>
                  <Badge variant="outline">{inc.busId}</Badge>
                </div>
                <CardDescription>{inc.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm space-y-1">
                  <p><strong>Driver:</strong> {inc.driver}</p>
                  <p><strong>Route:</strong> {inc.route}</p>
                  <p><strong>Reported:</strong> {new Date(inc.timestamp).toLocaleTimeString()}</p>
                </div>
                <Button 
                  onClick={() => handleAnalyze(inc)} 
                  className="w-full bg-primary"
                  disabled={loading}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Analyze & Generate Communication'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="min-h-[400px]">
          {aiResult ? (
            <Card className="h-full border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 text-primary" />
                  Intelligent Analysis Result
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-white rounded-lg border text-sm leading-relaxed shadow-sm">
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-primary" /> Incident Summary
                  </h4>
                  {aiResult.summary}
                </div>

                <Tabs defaultValue="students" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="parents">Parents</TabsTrigger>
                    <TabsTrigger value="staff">Staff</TabsTrigger>
                  </TabsList>
                  <TabsContent value="students" className="mt-4 space-y-4">
                    <div className="p-4 bg-white rounded-lg border italic text-sm">
                       <Users className="w-4 h-4 mb-2 text-primary" />
                       "{aiResult.communicationMessages.students}"
                    </div>
                    <Button size="sm" className="w-full bg-secondary">
                      <Send className="w-4 h-4 mr-2" /> Send to Student App
                    </Button>
                  </TabsContent>
                  <TabsContent value="parents" className="mt-4 space-y-4">
                    <div className="p-4 bg-white rounded-lg border italic text-sm">
                       <UserRound className="w-4 h-4 mb-2 text-primary" />
                       "{aiResult.communicationMessages.parents}"
                    </div>
                    <Button size="sm" className="w-full bg-secondary">
                      <Send className="w-4 h-4 mr-2" /> Send SMS to Parents
                    </Button>
                  </TabsContent>
                  <TabsContent value="staff" className="mt-4 space-y-4">
                    <div className="p-4 bg-white rounded-lg border italic text-sm">
                       <School className="w-4 h-4 mb-2 text-primary" />
                       "{aiResult.communicationMessages.collegeStaff}"
                    </div>
                    <Button size="sm" className="w-full bg-secondary">
                      <Send className="w-4 h-4 mr-2" /> Notify College Admin
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 text-center text-muted-foreground">
               <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
               <p>Select an incident to generate AI-powered communication messages and incident summaries.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
