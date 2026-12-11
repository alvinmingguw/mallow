import { useState } from "react";
import { ArrowLeft, Car, Clock, CheckCircle2, MapPin, AlertTriangle, ChevronRight, Zap } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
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
    toast({ title: "Parking demo complete", description: `Slot ${slots.find(s => s.id === selectedSlot)?.number} at ${mall?.name}. No real booking was made.` });
  };

  if (confirmed) {
    const slot = slots.find((s) => s.id === selectedSlot);
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 text-center bg-background">
        <div className="w-20 h-20 bg-[#388872]/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-[#388872]" />
        </div>
        <h2 className="text-[22px] font-bold text-foreground mb-2">Parking demo complete</h2>
        <p className="text-muted-foreground text-[14px] mb-6">This is a sample reservation. No real parking slot was reserved.</p>
        <div className="w-full bg-card rounded-[16px] border border-card-border p-4 text-left mb-6">
          {[
            { label: "Mall", value: mall?.name },
            { label: "Date", value: formatDate(dates[selectedDate]) },
            { label: "Time", value: selectedTime },
            { label: "Slot", value: `${selectedFloor} - ${slot?.number}` },
            { label: "Booking ID", value: `PKR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`, mono: true, primary: true },
          ].map(({ label, value, mono, primary }) => (
            <div key={label} className="flex justify-between py-2 border-b border-card-border last:border-0">
              <span className="text-muted-foreground text-[13px]">{label}</span>
              <span className={`text-[13px] font-bold ${mono ? "font-mono" : ""} ${primary ? "text-primary" : "text-foreground"}`}>{value}</span>
            </div>
          ))}
        </div>
        <Link href="/" className="w-full">
          <button data-testid="button-back-home" className="w-full bg-primary text-white rounded-[16px] py-3.5 font-bold text-[15px]">
            Back to Home
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-6 sticky top-0 z-40">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/">
            <button data-testid="button-back-parking" className="w-9 h-9 bg-muted rounded-[12px] flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </Link>
          <div>
            <h1 className="text-[18px] font-bold">Book Parking</h1>
            <p className="text-[12px] text-muted-foreground">Walk through a sample reservation</p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold transition-all ${
                  i < step ? "bg-[#388872] text-white" : i === step ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span className={`text-[10px] font-semibold whitespace-nowrap ${i === step ? "text-primary" : "text-muted-foreground"}`}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-1 mb-4 ${i < step ? "bg-[#388872]" : "bg-muted"}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Step 0: Select Mall */}
      {step === 0 && (
        <div className="px-4 mt-4">
          <p className="text-[13px] text-muted-foreground mb-3 font-semibold">Select a partner mall</p>
          <div className="flex flex-col gap-3">
            {malls.map((m) => (
              <button
                key={m.id}
                data-testid={`select-mall-${m.id}`}
                onClick={() => { setSelectedMall(m.id); setStep(1); }}
                className={`w-full text-left rounded-[16px] border-2 transition-all ${
                  selectedMall === m.id ? "border-primary bg-primary/5" : "border-card-border bg-card hover-elevate"
                }`}
              >
                <div className="flex items-center gap-3 p-4">
                  <img src={m.image} alt={m.name} className="w-16 h-16 rounded-[12px] object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[14px]">{m.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <p className="text-[12px] text-muted-foreground">{m.location} · {m.distance}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 mt-2`}>
                      <div className={`w-2 h-2 rounded-full ${m.parkingAvailable ? "bg-[#388872]" : "bg-[#E84040]"}`} />
                      <span className={`text-[12px] font-semibold ${m.parkingAvailable ? "text-[#388872]" : "text-[#E84040]"}`}>
                        {m.parkingAvailable ? `${m.parkingSlots} slots available` : "Full"}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Date & Time */}
      {step === 1 && (
        <div className="px-4 mt-4">
          <p className="text-[14px] font-bold mb-3">Select Date</p>
          <div className="flex gap-2 overflow-x-auto mobile-scroll pb-2">
            {dates.map((d, i) => (
              <button
                key={i}
                data-testid={`select-date-${i}`}
                onClick={() => setSelectedDate(i)}
                className={`flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-[16px] transition-all min-w-[60px] ${
                  selectedDate === i ? "bg-primary text-white shadow-sm" : "bg-card border border-card-border text-foreground"
                }`}
              >
                <span className={`text-[11px] font-semibold ${selectedDate === i ? "text-white/80" : "text-muted-foreground"}`}>
                  {d.toLocaleDateString("en", { weekday: "short" })}
                </span>
                <span className="text-[18px] font-extrabold leading-tight">{d.getDate()}</span>
                <span className={`text-[11px] ${selectedDate === i ? "text-white/80" : "text-muted-foreground"}`}>
                  {d.toLocaleDateString("en", { month: "short" })}
                </span>
              </button>
            ))}
          </div>

          <p className="text-[14px] font-bold mt-4 mb-3">Select Time Slot</p>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((ts) => (
              <button
                key={ts.id}
                data-testid={`select-time-${ts.id}`}
                disabled={!ts.available}
                onClick={() => setSelectedTime(ts.time)}
                className={`relative py-3 rounded-[12px] text-[12px] font-bold transition-all ${
                  !ts.available
                    ? "bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                    : selectedTime === ts.time
                    ? "bg-primary text-white shadow-sm"
                    : "bg-card border border-card-border text-foreground"
                }`}
              >
                {ts.time}
                {ts.peak && ts.available && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#FFC533] rounded-full border border-white" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-2 text-[12px] text-muted-foreground">
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-[#FFC533] rounded-full" /><span>Peak hours</span></div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-muted rounded-full border" /><span>Unavailable</span></div>
          </div>

          {selectedTime && (
            <div className="mt-4 p-3 bg-[#FFC533]/10 rounded-[12px] border border-[#FFC533]/30 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#FFC533] flex-shrink-0" />
              <p className="text-[12px] text-foreground font-medium">High demand expected. Book now to secure your spot.</p>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button data-testid="button-step-back-1" onClick={() => setStep(0)} className="flex-1 py-3.5 rounded-[16px] border border-card-border font-bold text-[14px] text-foreground">Back</button>
            <button
              data-testid="button-step-next-1"
              className={`flex-1 py-3.5 rounded-[16px] font-bold text-[14px] text-white transition-all ${selectedTime ? "bg-primary shadow-sm" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
              disabled={!selectedTime}
              onClick={() => setStep(2)}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Select Slot */}
      {step === 2 && (
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[14px] font-bold">Select Floor</p>
            <div className="flex gap-2">
              {["B1", "B2"].map((f) => (
                <button
                  key={f}
                  data-testid={`floor-${f}`}
                  onClick={() => setSelectedFloor(f)}
                  className={`px-4 py-1.5 rounded-[10px] text-[12px] font-bold transition-all ${
                    selectedFloor === f ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 mb-3 text-[12px] text-muted-foreground font-semibold">
            <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-[#388872]/20 border border-[#388872]" /><span>Available</span></div>
            <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-muted border border-card-border" /><span>Taken</span></div>
            <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-primary/20 border-2 border-primary" /><span>Selected</span></div>
          </div>

          <div className="bg-card rounded-[16px] border border-card-border p-4">
            <div className="text-center text-[11px] text-muted-foreground mb-4 font-bold tracking-widest uppercase">↑ Entrance</div>
            <div className="grid grid-cols-5 gap-2">
              {["A", "B", "C"].map((zone) => (
                <div key={zone} className="contents">
                  {floorSlots.filter((s) => s.zone === zone).map((slot) => (
                    <button
                      key={slot.id}
                      data-testid={`slot-${slot.number}`}
                      disabled={!slot.available}
                      onClick={() => slot.available && setSelectedSlot(slot.id)}
                      className={`aspect-square rounded-[10px] text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
                        !slot.available
                          ? "bg-muted text-muted-foreground cursor-not-allowed opacity-40"
                          : selectedSlot === slot.id
                          ? "bg-primary/20 border-2 border-primary text-primary"
                          : slot.type === "ev"
                          ? "bg-[#3483E9]/10 border border-[#3483E9] text-[#3483E9]"
                          : slot.type === "vip"
                          ? "bg-purple-500/10 border border-purple-400 text-purple-600"
                          : "bg-[#388872]/15 border border-[#388872] text-[#388872]"
                      }`}
                    >
                      <span>{slot.number}</span>
                      {slot.type === "ev" && <Zap className="w-2 h-2" />}
                    </button>
                  ))}
                  <div className="col-span-5 text-center text-[10px] text-muted-foreground py-1 font-semibold">Zone {zone}</div>
                </div>
              ))}
            </div>
          </div>

          {selectedSlot && (
            <div className="mt-3 p-3 bg-primary/5 rounded-[12px] border border-primary/20 flex items-center gap-2">
              <Car className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-[13px] font-semibold text-foreground">
                Selected: <span className="text-primary font-bold">{selectedFloor} - {slots.find(s => s.id === selectedSlot)?.number}</span>
              </p>
            </div>
          )}

          <div className="flex gap-3 mt-4">
            <button data-testid="button-step-back-2" onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-[16px] border border-card-border font-bold text-[14px]">Back</button>
            <button
              data-testid="button-step-next-2"
              disabled={!selectedSlot}
              onClick={() => setStep(3)}
              className={`flex-1 py-3.5 rounded-[16px] font-bold text-[14px] text-white transition-all ${selectedSlot ? "bg-primary shadow-sm" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && mall && (
        <div className="px-4 mt-4 pb-4">
          {/* Booking Banner */}
          <div className="parking-gradient rounded-[20px] p-4 mb-4 flex items-center gap-3">
            <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-[12px]">Booking Summary</p>
              <p className="text-white font-bold text-[16px]">{mall.name}</p>
            </div>
          </div>

          <div className="bg-card rounded-[16px] border border-card-border p-4 mb-4">
            {[
              { icon: MapPin, label: "Location", value: mall.address },
              { icon: Clock, label: "Date", value: formatDate(dates[selectedDate]) },
              { icon: Clock, label: "Time", value: selectedTime },
              { icon: Car, label: "Slot", value: `${selectedFloor} - ${slots.find(s => s.id === selectedSlot)?.number}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 py-2.5 border-b border-card-border last:border-0">
                <div className="w-8 h-8 bg-primary/10 rounded-[10px] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground font-semibold">{label}</p>
                  <p className="font-bold text-[13px]">{value}</p>
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center pt-3">
              <p className="text-muted-foreground text-[13px]">Parking fee</p>
              <p className="font-bold text-foreground">Rp 5,000/hour</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button data-testid="button-step-back-3" onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-[16px] border border-card-border font-bold text-[14px]">Back</button>
            <button data-testid="button-confirm-parking" onClick={handleConfirm} className="flex-1 py-3.5 rounded-[16px] bg-primary text-white font-bold text-[14px] shadow-sm">
              Finish demo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
