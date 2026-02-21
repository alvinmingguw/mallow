import { useLocation, Link } from "wouter";
import { Home, Search, Map, Car, User } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Search, label: "Discover", path: "/discover" },
  { icon: Map, label: "Map", path: "/map" },
  { icon: Car, label: "Parking", path: "/parking" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="bg-card border-t border-card-border">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = path === "/" ? location === "/" : location.startsWith(path);
          return (
            <Link
              key={path}
              href={path}
              data-testid={`nav-${label.toLowerCase()}`}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className={`relative p-1.5 rounded-xl transition-all duration-200 ${isActive ? "bg-primary/10" : ""}`}>
                <Icon
                  className={`w-5 h-5 transition-all duration-200 ${isActive ? "stroke-[2.5]" : "stroke-[1.75]"}`}
                />
              </div>
              <span className={`text-[10px] font-medium leading-none ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
