import { useState } from "react";
import { User, Bell, Car, Tag, Heart, Settings, ChevronRight, Shield, HelpCircle, LogOut, Edit2, Star, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const userProfile = {
  name: "Alex Rasyid",
  email: "alex.rasyid@email.com",
  phone: "+62 812 3456 7890",
  memberSince: "January 2024",
  tier: "Gold Member",
  points: 2840,
  avatar: null,
  preferences: ["Fashion", "F&B", "Electronics"],
};

const parkingHistory = [
  { id: "pk1", mall: "Grand Indonesia", slot: "B1-A3", date: "2026-02-18", time: "14:00", duration: "2 hours" },
  { id: "pk2", mall: "Central Park", slot: "B2-C7", date: "2026-02-10", time: "11:00", duration: "3 hours" },
  { id: "pk3", mall: "Plaza Senayan", slot: "B1-B5", date: "2026-01-25", time: "16:00", duration: "1 hour" },
];

const categoryOptions = ["Fashion", "F&B", "Electronics", "Entertainment", "Beauty", "Sports", "Lifestyle"];

export default function Profile() {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState(userProfile.preferences);
  const [notifications, setNotifications] = useState({
    promotions: true,
    parking: true,
    vouchers: false,
  });
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const togglePreference = (cat: string) => {
    setPreferences((prev) =>
      prev.includes(cat) ? prev.filter((p) => p !== cat) : [...prev, cat]
    );
  };

  const toggleSection = (section: string) => {
    setActiveSection((prev) => (prev === section ? null : section));
  };

  const handleSave = () => {
    toast({ title: "Preferences saved", description: "Your profile has been updated." });
    setActiveSection(null);
  };

  const activeVouchers = myVouchers.filter((v) => !v.used);

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Profile Header */}
      <div className="brand-gradient px-4 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-white/30 blur-2xl" />
        </div>
        <div className="relative flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 bg-white/30 rounded-2xl flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <button data-testid="button-edit-avatar" className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
              <Edit2 className="w-3 h-3 text-primary" />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-xl">{userProfile.name}</h1>
            <p className="text-white/80 text-sm">{userProfile.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-amber-400/30 text-white border-0 flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                {userProfile.tier}
              </Badge>
              <Badge className="bg-white/20 text-white border-0">{userProfile.points} pts</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 -mt-5">
        <div className="bg-card rounded-2xl shadow-md p-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{activeVouchers.length}</p>
            <p className="text-xs text-muted-foreground">Vouchers</p>
          </div>
          <div className="text-center border-x border-card-border">
            <p className="text-xl font-bold text-foreground">{parkingHistory.length}</p>
            <p className="text-xs text-muted-foreground">Bookings</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{userProfile.points}</p>
            <p className="text-xs text-muted-foreground">Points</p>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="px-4 mt-4">
        <button
          data-testid="section-preferences"
          onClick={() => toggleSection("preferences")}
          className="w-full flex items-center justify-between py-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Shopping Preferences</p>
              <p className="text-xs text-muted-foreground">{preferences.join(", ")}</p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeSection === "preferences" ? "rotate-90" : ""}`} />
        </button>

        {activeSection === "preferences" && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  data-testid={`pref-${cat}`}
                  onClick={() => togglePreference(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    preferences.includes(cat)
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <Button data-testid="button-save-preferences" size="sm" onClick={handleSave} className="w-full">Save Preferences</Button>
          </div>
        )}
        <Separator />
      </div>

      {/* Notification Settings */}
      <div className="px-4">
        <button
          data-testid="section-notifications"
          onClick={() => toggleSection("notifications")}
          className="w-full flex items-center justify-between py-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-secondary/10 rounded-xl flex items-center justify-center">
              <Bell className="w-4 h-4 text-secondary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Notifications</p>
              <p className="text-xs text-muted-foreground">Manage your alerts</p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeSection === "notifications" ? "rotate-90" : ""}`} />
        </button>

        {activeSection === "notifications" && (
          <div className="mb-4 space-y-3">
            {[
              { key: "promotions" as const, label: "Promotion Alerts", desc: "New deals near you" },
              { key: "parking" as const, label: "Parking Updates", desc: "Slot availability changes" },
              { key: "vouchers" as const, label: "Voucher Expiry", desc: "Reminders before expiry" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between bg-muted rounded-xl px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <Switch
                  data-testid={`switch-${key}`}
                  checked={notifications[key]}
                  onCheckedChange={(v) => setNotifications((prev) => ({ ...prev, [key]: v }))}
                />
              </div>
            ))}
          </div>
        )}
        <Separator />
      </div>

      {/* Parking History */}
      <div className="px-4">
        <button
          data-testid="section-parking-history"
          onClick={() => toggleSection("parking")}
          className="w-full flex items-center justify-between py-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <Car className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Parking History</p>
              <p className="text-xs text-muted-foreground">{parkingHistory.length} past bookings</p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeSection === "parking" ? "rotate-90" : ""}`} />
        </button>

        {activeSection === "parking" && (
          <div className="mb-4 flex flex-col gap-2">
            {parkingHistory.map((item) => (
              <div key={item.id} data-testid={`history-parking-${item.id}`} className="bg-muted rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm">{item.mall}</p>
                  <Badge className="bg-card text-muted-foreground border-0 text-xs">{item.slot}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{item.date} · {item.time} · {item.duration}</p>
              </div>
            ))}
          </div>
        )}
        <Separator />
      </div>

      {/* Voucher History */}
      <div className="px-4">
        <button
          data-testid="section-voucher-history"
          onClick={() => toggleSection("vouchers")}
          className="w-full flex items-center justify-between py-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Tag className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Voucher History</p>
              <p className="text-xs text-muted-foreground">{myVouchers.length} total vouchers</p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeSection === "vouchers" ? "rotate-90" : ""}`} />
        </button>

        {activeSection === "vouchers" && (
          <div className="mb-4 flex flex-col gap-2">
            {myVouchers.map((v) => (
              <div key={v.id} data-testid={`history-voucher-${v.id}`} className="bg-muted rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">{v.title}</p>
                  <p className="text-xs text-muted-foreground">{v.purchaseDate} · {v.mall}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm text-foreground">Rp {v.value.toLocaleString("id-ID")}</p>
                  <Badge className={`text-xs border-0 ${v.used ? "bg-muted text-muted-foreground" : "bg-emerald-500/10 text-emerald-600"}`}>
                    {v.used ? "Used" : "Active"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
        <Separator />
      </div>

      {/* Other Links */}
      <div className="px-4 mt-2">
        {[
          { icon: Settings, label: "Account Settings", testId: "link-settings" },
          { icon: Shield, label: "Privacy & Security", testId: "link-privacy" },
          { icon: HelpCircle, label: "Help & Support", testId: "link-help" },
        ].map(({ icon: Icon, label, testId }) => (
          <div key={label}>
            <button
              data-testid={testId}
              className="w-full flex items-center justify-between py-3"
              onClick={() => toast({ title: label, description: "This feature is coming soon." })}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="font-semibold text-sm">{label}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <Separator />
          </div>
        ))}

        <button
          data-testid="button-logout"
          className="w-full flex items-center gap-3 py-4 mt-2"
          onClick={() => toast({ title: "Logged out", description: "See you next time!" })}
        >
          <div className="w-9 h-9 bg-red-500/10 rounded-xl flex items-center justify-center">
            <LogOut className="w-4 h-4 text-red-500" />
          </div>
          <p className="font-semibold text-sm text-red-500">Log Out</p>
        </button>
      </div>

      <div className="h-4" />
    </div>
  );
}
