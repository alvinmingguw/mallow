import { useState } from "react";
import { ArrowLeft, Car, Clock, CheckCircle2, MapPin, AlertTriangle, ChevronRight, Zap } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { malls } from "@/data/malls";
import { generateParkingSlots, timeSlots } from "@/data/parking";
import { useToast } from "@/hooks/use-toast";

const steps = ["Mall", "Date & Time", "Slot", "Confirm"];

const today = new Date();
const dates = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  return d;
});

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

export default function ParkingBooking() {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [selectedMall, setSelectedMall] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState("B1");

  const mall = malls.find((m) => m.id === selectedMall);
  const slots = selectedMall ? generateParkingSlots(selectedMall) : [];
  const floorSlots = slots.filter((s) => s.floor === selectedFloor);

  const handleConfirm = () => {
    setConfirmed(true);
    toast({ title: "Parking booked!", description: `Slot ${selectedSlot} at ${mall?.name} confirmed.` });
  };

  if (confirmed) {
    const slot = slots.find((s) => s.id === selectedSlot);
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 text-center pb-20">
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
        <p className="text-muted-foreground text-sm mb-6">Your parking slot has been reserved successfully.</p>
        <Card className="w-full text-left mb-6">
          <CardContent className="p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground text-sm">Mall</span>
              <span className="font-semibold text-sm">{mall?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground text-sm">Date</span>
              <span className="font-semibold text-sm">{formatDate(dates[selectedDate])}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground text-sm">Time</span>
              <span className="font-semibold text-sm">{selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground text-sm">Slot</span>
              <span className="font-semibold text-sm">{slot?.floor} - {slot?.number}</span>
            </div>
            <div className="pt-2 border-t border-card-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">Booking ID</span>
                <span className="font-mono font-bold text-sm text-primary">PKR-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Link href="/">
          <Button data-testid="button-back-home" className="w-full">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-4 sticky top-0 z-40">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/">
            <button data-testid="button-back-parking" className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </Link>
          <div>
            <h1 className="text-lg font-bold">Book Parking</h1>
            <p className="text-xs text-muted-foreground">Reserve your spot in advance</p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                i < step ? "bg-emerald-500 text-white" : i === step ? "bg-primary text-white" : "bg-muted text-muted-foreground"
              }`}>
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`text-[10px] font-medium ${i === step ? "text-primary" : "text-muted-foreground"}`}>{s}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? "bg-emerald-500" : "bg-muted"}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Step 0: Select Mall */}
      {step === 0 && (
        <div className="px-4 mt-4">
          <p className="text-sm text-muted-foreground mb-3">Select a partner mall</p>
          <div className="flex flex-col gap-3">
            {malls.map((m) => (
              <button
                key={m.id}
                data-testid={`select-mall-${m.id}`}
                onClick={() => {
                  setSelectedMall(m.id);
                  setStep(1);
                }}
                className={`w-full text-left rounded-2xl border transition-all ${
                  selectedMall === m.id
                    ? "border-primary bg-primary/5"
                    : "border-card-border bg-card hover-elevate"
                }`}
              >
                <div className="flex items-center gap-3 p-4">
                  <img src={m.image} alt={m.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{m.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{m.location} · {m.distance}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 mt-2 ${m.parkingAvailable ? "text-emerald-600" : "text-red-500"}`}>
                      <div className={`w-2 h-2 rounded-full ${m.parkingAvailable ? "bg-emerald-500" : "bg-red-500"}`} />
                      <span className="text-xs font-medium">
                        {m.parkingAvailable ? `${m.parkingSlots} slots available` : "Full"}
                      </span>
                    </div>
                  </div>
                  {!m.parkingAvailable && (
                    <Badge className="bg-red-500/10 text-red-500 border-0 text-xs">Full</Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Select Date & Time */}
      {step === 1 && (
        <div className="px-4 mt-4">
          <p className="text-sm font-semibold mb-3">Select Date</p>
          <div className="flex gap-2 overflow-x-auto mobile-scroll pb-2">
            {dates.map((d, i) => (
              <button
                key={i}
                data-testid={`select-date-${i}`}
                onClick={() => setSelectedDate(i)}
                className={`flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-2xl transition-all ${
                  selectedDate === i ? "bg-primary text-white" : "bg-card border border-card-border text-foreground"
                }`}
              >
                <span className={`text-xs font-medium ${selectedDate === i ? "text-white/80" : "text-muted-foreground"}`}>
                  {d.toLocaleDateString("en", { weekday: "short" })}
                </span>
                <span className="text-lg font-bold leading-tight">{d.getDate()}</span>
                <span className={`text-xs ${selectedDate === i ? "text-white/80" : "text-muted-foreground"}`}>
                  {d.toLocaleDateString("en", { month: "short" })}
                </span>
              </button>
            ))}
          </div>

          <p className="text-sm font-semibold mt-4 mb-3">Select Time Slot</p>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((ts) => (
              <button
                key={ts.id}
                data-testid={`select-time-${ts.id}`}
                disabled={!ts.available}
                onClick={() => setSelectedTime(ts.time)}
                className={`relative py-3 rounded-xl text-xs font-semibold transition-all ${
                  !ts.available
                    ? "bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                    : selectedTime === ts.time
                    ? "bg-primary text-white shadow-sm"
                    : "bg-card border border-card-border text-foreground"
                }`}
              >
                {ts.time}
                {ts.peak && ts.available && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-amber-400 rounded-full" />
              <span>Peak hours</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-muted rounded-full" />
              <span>Unavailable</span>
            </div>
          </div>

          {selectedTime && (
            <div className="mt-4 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <p className="text-xs text-amber-700 dark:text-amber-400">
                Peak prediction: High demand expected. Book now to secure your spot.
              </p>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <Button data-testid="button-step-back-1" variant="outline" onClick={() => setStep(0)} className="flex-1">Back</Button>
            <Button
              data-testid="button-step-next-1"
              className="flex-1"
              disabled={!selectedTime}
              onClick={() => setStep(2)}
            >
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Select Slot */}
      {step === 2 && (
        <div className="px-4 mt-4">
          <div className="flex items-center gap-2 mb-3">
            <p className="text-sm font-semibold">Select Floor</p>
            <div className="flex gap-2 ml-auto">
              {["B1", "B2"].map((f) => (
                <button
                  key={f}
                  data-testid={`floor-${f}`}
                  onClick={() => setSelectedFloor(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedFloor === f ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mb-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-emerald-500/20 border border-emerald-500 rounded-sm" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-muted border border-card-border rounded-sm" />
              <span>Taken</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-primary/20 border border-primary rounded-sm" />
              <span>Selected</span>
            </div>
          </div>

          {/* Parking Grid - Cinema Style */}
          <div className="bg-card rounded-2xl border border-card-border p-4">
            <div className="text-center text-xs text-muted-foreground mb-4 font-medium tracking-wide">ENTRANCE</div>
            <div className="grid grid-cols-5 gap-2">
              {["A", "B", "C"].map((zone) => (
                <div key={zone} className="contents">
                  {floorSlots.filter((s) => s.zone === zone).map((slot) => (
                    <button
                      key={slot.id}
                      data-testid={`slot-${slot.number}`}
                      disabled={!slot.available}
                      onClick={() => slot.available && setSelectedSlot(slot.id)}
                      className={`aspect-square rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
                        !slot.available
                          ? "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                          : selectedSlot === slot.id
                          ? "bg-primary/20 border-2 border-primary text-primary"
                          : slot.type === "ev"
                          ? "bg-secondary/15 border border-secondary text-secondary"
                          : slot.type === "disabled"
                          ? "bg-amber-500/15 border border-amber-500 text-amber-600"
                          : slot.type === "vip"
                          ? "bg-purple-500/15 border border-purple-500 text-purple-600"
                          : "bg-emerald-500/15 border border-emerald-500 text-emerald-700"
                      }`}
                    >
                      <span>{slot.number}</span>
                      {slot.type === "ev" && <Zap className="w-2 h-2" />}
                    </button>
                  ))}
                  <div className="col-span-5 text-center text-[10px] text-muted-foreground py-1">Zone {zone}</div>
                </div>
              ))}
            </div>
          </div>

          {selectedSlot && (
            <div className="mt-3 p-3 bg-primary/5 rounded-xl border border-primary/20 flex items-center gap-2">
              <Car className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-sm font-medium text-foreground">
                Selected: <span className="text-primary font-bold">{selectedFloor} - {slots.find(s => s.id === selectedSlot)?.number}</span>
              </p>
            </div>
          )}

          <div className="flex gap-3 mt-4">
            <Button data-testid="button-step-back-2" variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
            <Button
              data-testid="button-step-next-2"
              className="flex-1"
              disabled={!selectedSlot}
              onClick={() => setStep(3)}
            >
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && mall && (
        <div className="px-4 mt-4">
          <h2 className="font-bold mb-4">Booking Summary</h2>
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-card-border">
                <img src={mall.image} alt={mall.name} className="w-14 h-14 rounded-xl object-cover" />
                <div>
                  <p className="font-bold">{mall.name}</p>
                  <p className="text-xs text-muted-foreground">{mall.address}</p>
                </div>
              </div>
              {[
                { icon: Clock, label: "Date", value: formatDate(dates[selectedDate]) },
                { icon: Clock, label: "Time", value: selectedTime },
                { icon: Car, label: "Slot", value: `${selectedFloor} - ${slots.find(s => s.id === selectedSlot)?.number}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-semibold text-sm">{value}</p>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-card-border">
                <div className="flex justify-between items-center">
                  <p className="text-muted-foreground text-sm">Parking fee</p>
                  <p className="font-bold text-foreground">Rp 5,000/hour</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Payment on exit</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3 mt-4">
            <Button data-testid="button-step-back-3" variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
            <Button data-testid="button-confirm-parking" className="flex-1" onClick={handleConfirm}>
              Confirm Booking
            </Button>
          </div>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}
