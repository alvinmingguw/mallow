import { useState } from "react";
import { User, Bell, Car, Tag, Heart, Settings, ChevronRight, Shield, HelpCircle, LogOut, Edit2, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const userProfile = {
  name: "Demo Member",
  email: "demo@example.invalid",
  tier: "Gold Member",
  points: 2840,
  preferences: ["Beauty", "Fashion", "F&B"],
};

const parkingHistory = [
  { id: "pk1", mall: "Grand Indonesia", slot: "B1-A3", date: "2026-02-18", duration: "2 hrs" },
  { id: "pk2", mall: "Central Park", slot: "B2-C7", date: "2026-02-10", duration: "3 hrs" },
  { id: "pk3", mall: "Plaza Senayan", slot: "B1-B5", date: "2026-01-25", duration: "1 hr" },
];

const categoryOptions = ["Fashion", "F&B", "Electronics", "Entertainment", "Beauty", "Sports", "Lifestyle"];

export default function Profile() {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState(userProfile.preferences);
  const [notifications, setNotifications] = useState({ promotions: true, parking: true, vouchers: false });
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const togglePreference = (cat: string) => {
    setPreferences((prev) => prev.includes(cat) ? prev.filter((p) => p !== cat) : [...prev, cat]);
  };

  const handleSave = () => {
    toast({ title: "Preferences saved", description: "Only this demo session is updated." });
    setActiveSection(null);
  };

  const activeVouchers = myVouchers.filter((v) => !v.used);

  const sectionItems = [
    {
      id: "preferences", label: "Shopping Preferences", sublabel: preferences.join(", "),
      icon: Heart, iconBg: "#E84040",
      content: (
        <div className="pb-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {categoryOptions.map((cat) => (
              <button
                key={cat}
                data-testid={`pref-${cat}`}
                onClick={() => togglePreference(cat)}
                className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${preferences.includes(cat) ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button data-testid="button-save-preferences" onClick={handleSave} className="w-full bg-primary text-white py-3 rounded-[14px] font-bold text-[14px]">
            Save Preferences
          </button>
        </div>
      )
    },
    {
      id: "notifications", label: "Notifications", sublabel: "Manage your alerts",
      icon: Bell, iconBg: "#3483E9",
      content: (
        <div className="pb-4 space-y-2">
          {[
            { key: "promotions" as const, label: "Promotion Alerts", desc: "New deals near you" },
            { key: "parking" as const, label: "Parking Updates", desc: "Slot availability changes" },
            { key: "vouchers" as const, label: "Voucher Expiry", desc: "Reminders before expiry" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between bg-muted rounded-[14px] px-4 py-3">
              <div>
                <p className="text-[13px] font-bold">{label}</p>
                <p className="text-[12px] text-muted-foreground">{desc}</p>
              </div>
              <Switch
                data-testid={`switch-${key}`}
                checked={notifications[key]}
                onCheckedChange={(v) => setNotifications((prev) => ({ ...prev, [key]: v }))}
              />
            </div>
          ))}
        </div>
      )
    },
    {
      id: "parking", label: "Parking History", sublabel: `${parkingHistory.length} past bookings`,
      icon: Car, iconBg: "#FFC533",
      content: (
        <div className="pb-4 flex flex-col gap-2">
          {parkingHistory.map((item) => (
            <div key={item.id} data-testid={`history-parking-${item.id}`} className="bg-muted rounded-[14px] p-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-[13px]">{item.mall}</p>
                <p className="text-[12px] text-muted-foreground">{item.date} · {item.duration}</p>
              </div>
              <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-card text-muted-foreground">{item.slot}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      id: "vouchers", label: "Voucher History", sublabel: `${myVouchers.length} total vouchers`,
      icon: Tag, iconBg: "#388872",
      content: (
        <div className="pb-4 flex flex-col gap-2">
          {myVouchers.map((v) => (
            <div key={v.id} data-testid={`history-voucher-${v.id}`} className="bg-muted rounded-[14px] p-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-[13px]">{v.title}</p>
                <p className="text-[12px] text-muted-foreground">{v.purchaseDate}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[13px]">Rp {v.value.toLocaleString("id-ID")}</p>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${v.used ? "bg-muted text-muted-foreground" : "bg-[#388872]/10 text-[#388872]"}`}>
                  {v.used ? "Used" : "Active"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )
    },
  ];

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="header-gradient px-4 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative flex items-center gap-4">
          <div className="relative">
            <div className="w-[72px] h-[72px] bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
              <User className="w-9 h-9 text-white" />
            </div>
            <button data-testid="button-edit-avatar" className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm">
              <Edit2 className="w-3.5 h-3.5 text-primary" />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-[20px]">{userProfile.name}</h1>
            <p className="text-white/75 text-[13px]">{userProfile.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 bg-[#FFC533]/25 px-2.5 py-1 rounded-full">
                <Star className="w-3 h-3 text-[#FFC533] fill-[#FFC533]" />
                <span className="text-white text-[11px] font-bold">{userProfile.tier}</span>
              </div>
              <div className="bg-white/15 px-2.5 py-1 rounded-full">
                <span className="text-white text-[11px] font-bold">{userProfile.points} pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 mt-4 bg-card rounded-[20px] shadow-md p-4 grid grid-cols-3 gap-4">
        {[
          { label: "Vouchers", value: activeVouchers.length },
          { label: "Bookings", value: parkingHistory.length },
          { label: "Points", value: userProfile.points },
        ].map(({ label, value }, idx) => (
          <div key={label} className={`text-center ${idx < 2 ? "border-r border-card-border" : ""}`}>
            <p className="text-[22px] font-extrabold text-foreground">{value}</p>
            <p className="text-[12px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Expandable Sections */}
      <div className="mx-4 mt-4 bg-card rounded-[20px] border border-card-border overflow-hidden">
        {sectionItems.map((section, idx) => (
          <div key={section.id}>
            <button
              data-testid={`section-${section.id}`} aria-expanded={activeSection === section.id}
              onClick={() => setActiveSection(prev => prev === section.id ? null : section.id)}
              className="w-full flex items-center justify-between px-4 py-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ backgroundColor: section.iconBg + "18" }}>
                  <section.icon className="w-4 h-4" style={{ color: section.iconBg }} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-[14px]">{section.label}</p>
                  <p className="text-[12px] text-muted-foreground truncate max-w-[180px]">{section.sublabel}</p>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${activeSection === section.id ? "rotate-90" : ""}`} />
            </button>
            {activeSection === section.id && (
              <div className="px-4 border-t border-card-border pt-3">
                {section.content}
              </div>
            )}
            {idx < sectionItems.length - 1 && <Separator />}
          </div>
        ))}
      </div>

      {/* Other Links */}
      <div className="mx-4 mt-4 bg-card rounded-[20px] border border-card-border overflow-hidden">
        {[
          { icon: Settings, label: "Account Settings", testId: "link-settings" },
          { icon: Shield, label: "Privacy & Security", testId: "link-privacy" },
          { icon: HelpCircle, label: "Help & Support", testId: "link-help" },
        ].map(({ icon: Icon, label, testId }, idx, arr) => (
          <div key={label}>
            <button
              data-testid={testId}
              className="w-full flex items-center justify-between px-4 py-4"
              onClick={() => toast({ title: label, description: "Coming soon." })}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-muted rounded-[12px] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="font-bold text-[14px]">{label}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            {idx < arr.length - 1 && <Separator />}
          </div>
        ))}
      </div>

      {/* Log Out */}
      <div className="mx-4 mt-3 mb-4">
        <button
          data-testid="button-logout"
          className="w-full flex items-center gap-3 bg-[#E84040]/8 border border-[#E84040]/20 rounded-[16px] px-4 py-4"
          onClick={() => { setPreferences(userProfile.preferences); setNotifications({ promotions: true, parking: true, vouchers: false }); setActiveSection(null); toast({ title: "Demo preferences reset" }); }}
        >
          <div className="w-9 h-9 bg-[#E84040]/10 rounded-[12px] flex items-center justify-center">
            <LogOut className="w-4 h-4 text-[#E84040]" />
          </div>
          <p className="font-bold text-[14px] text-[#E84040]">Reset demo preferences</p>
        </button>
      </div>
    </div>
  );
}
