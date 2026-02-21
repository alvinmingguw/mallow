export interface ParkingSlot {
  id: string;
  zone: string;
  number: string;
  available: boolean;
  type: "regular" | "disabled" | "ev" | "vip";
  floor: string;
}

export interface ParkingTimeSlot {
  id: string;
  time: string;
  available: boolean;
  peak: boolean;
}

export const generateParkingSlots = (mallId: string): ParkingSlot[] => {
  const zones = ["A", "B", "C"];
  const floors = ["B1", "B2"];
  const slots: ParkingSlot[] = [];

  floors.forEach((floor) => {
    zones.forEach((zone) => {
      for (let i = 1; i <= 10; i++) {
        const id = `${mallId}-${floor}-${zone}${i}`;
        slots.push({
          id,
          zone,
          number: `${zone}${i}`,
          floor,
          available: Math.random() > 0.35,
          type:
            i === 1
              ? "disabled"
              : i === 2
                ? "ev"
                : i >= 9
                  ? "vip"
                  : "regular",
        });
      }
    });
  });

  return slots;
};

export const timeSlots: ParkingTimeSlot[] = [
  { id: "t1", time: "08:00", available: true, peak: false },
  { id: "t2", time: "09:00", available: true, peak: false },
  { id: "t3", time: "10:00", available: true, peak: false },
  { id: "t4", time: "11:00", available: true, peak: false },
  { id: "t5", time: "12:00", available: false, peak: true },
  { id: "t6", time: "13:00", available: false, peak: true },
  { id: "t7", time: "14:00", available: true, peak: true },
  { id: "t8", time: "15:00", available: true, peak: true },
  { id: "t9", time: "16:00", available: false, peak: true },
  { id: "t10", time: "17:00", available: false, peak: true },
  { id: "t11", time: "18:00", available: true, peak: true },
  { id: "t12", time: "19:00", available: true, peak: false },
  { id: "t13", time: "20:00", available: true, peak: false },
  { id: "t14", time: "21:00", available: true, peak: false },
];
