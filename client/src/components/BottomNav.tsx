import { useLocation, Link } from "wouter";
import { Home, Compass, Car, Ticket, User } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Compass, label: "Navigate", path: "/map" },
  { icon: Car, label: "Parking", path: "/parking" },
  { icon: Ticket, label: "Voucher", path: "/vouchers" },
  { icon: User, label: "Account", path: "/profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav aria-label="Mobile navigation" className="bg-card border-t border-card-border">
      <div className="flex items-center justify-around px-1 py-2" style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom, 0px))" }}>
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = path === "/" ? location === "/" : location.startsWith(path);
          return (
            <Link
              key={path}
              href={path}
              aria-current={isActive ? "page" : undefined}
              data-testid={`nav-${label.toLowerCase()}`}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[52px] ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className={`relative flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-200 ${isActive ? "bg-primary/10" : ""}`}>
                <Icon
                  className={`w-5 h-5 transition-all duration-200 ${isActive ? "text-primary stroke-[2.2]" : "stroke-[1.75]"}`}
                />
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </div>
              <span className={`text-[11px] font-semibold leading-none ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
