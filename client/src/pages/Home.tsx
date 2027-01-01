import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ArrowDownRight, ArrowRight, Bell, Car, ChevronDown, Compass, MapPin, Store, Ticket } from "lucide-react";
import { malls } from "@/data/malls";
import { promotions } from "@/data/promotions";
import { myVouchers } from "@/data/vouchers";

const featuredIds = ["p1", "p10", "p2", "p11", "p14"];
const featured = featuredIds.flatMap(id => promotions.filter(promo => promo.id === id));
const quickActions = [
  { icon: Compass, label: "Navigate", detail: "Explore floor plans", href: "/map", testId: "quick-navigate" },
  { icon: Car, label: "Parking", detail: "Try a reservation", href: "/parking", testId: "quick-parking" },
  { icon: Ticket, label: "Vouchers", detail: "Browse offers", href: "/vouchers", testId: "quick-vouchers" },
  { icon: Store, label: "Stores", detail: "Explore the directory", href: "/discover", testId: "quick-discover" },
];

function MallPhoto({src}:{src:string}) {
  const ref=useRef<HTMLImageElement>(null),[loaded,setLoaded]=useState(false);
  useEffect(()=>{if(ref.current?.complete)setLoaded(true)},[src]);
  return <img ref={ref} src={src} alt="" loading="lazy" data-motion-loading={!loaded} onLoad={()=>setLoaded(true)} onError={()=>setLoaded(true)} />;
}
export default function Home() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mallIndex, setMallIndex] = useState(0);
  const [quickMall,setQuickMall]=useState<string|null>(null);
  const swipe=useRef<{id:number;x:number;y:number;mall:string}|null>(null);
  const suppress=useRef(false);
  const currentMall = malls[mallIndex] ?? malls[0];
  const balance = myVouchers.filter(v => !v.used).reduce((sum, v) => sum + v.value, 0);
  return (
    <div className="mobile-scroll overflow-y-auto h-full mallow-home">
      <div className="mallow-home-inner">
        <header className="mallow-home-top">
          <div className="mallow-edition"><span /> The Jakarta mall guide</div>
          <div className="mallow-top-options">
            <label className="mallow-location">
              <MapPin size={15} aria-hidden="true" /><span className="sr-only">Featured mall</span>
              <select data-testid="button-location-selector" value={mallIndex} onChange={event => setMallIndex(Number(event.target.value))}>
                {malls.map((mall, index) => <option value={index} key={mall.id}>{mall.name}</option>)}
              </select>
              <ChevronDown aria-hidden="true" size={14} />
            </label>
            <button type="button" className="mallow-bell" data-testid="button-notifications" aria-label="Notifications"
              aria-expanded={notificationsOpen} aria-controls="mallow-notifications"
              onClick={() => setNotificationsOpen(open => !open)}
              onKeyDown={event => { if (event.key === "Escape") setNotificationsOpen(false); }}>
              <Bell size={17} aria-hidden="true" />
            </button>
            <div className="mallow-notifications" id="mallow-notifications" hidden={!notificationsOpen}>
              <strong>You’re all caught up</strong><p>No notifications in this preview.</p>
            </div>
          </div>
        </header>
        <section className="mallow-hero" aria-labelledby="mallow-headline">
          <div className="mallow-hero-copy">
            <p className="mallow-index">01 / EXPLORE THE CITY</p>
            <h1 id="mallow-headline">Make a day of it.</h1>
            <p className="mallow-intro">Find your next stop, plan where to park, and see what’s on inside.</p>
            <Link className="mallow-cta" href="/discover">Explore malls <ArrowDownRight size={17} aria-hidden="true" /></Link>
          </div>
          <Link href={`/mall/${currentMall.id}`} className="mallow-hero-photo" aria-label={`Explore ${currentMall.name}`}>
            <img src={currentMall.image} alt="" fetchPriority="high" />
            <div className="mallow-photo-label"><div><span>IN THE SPOTLIGHT</span><strong>{currentMall.name}</strong></div><span className="mallow-circle-arrow"><ArrowRight size={19} /></span></div>
          </Link>
        </section>

        <section className="mallow-section" aria-label="Quick actions">
          <div className="mallow-shortcuts">
            {quickActions.map(({ icon: Icon, label, detail, href, testId }) => <Link className="mallow-shortcut" href={href} data-testid={testId} key={label}>
              <span className="mallow-shortcut-icon"><Icon size={21} aria-hidden="true" /></span><div><strong>{label}</strong><small>{detail}</small></div>
              <ArrowRight className="mallow-shortcut-arrow" size={15} aria-hidden="true" />
            </Link>)}
          </div>
        </section>

        <section className="mallow-section" aria-labelledby="mallow-malls">
          <div className="mallow-section-top"><div><p className="mallow-index">02 / MALL DIRECTORY</p><h2 id="mallow-malls">Choose your stop.</h2></div><Link href="/discover" data-testid="link-all-malls">All malls <ArrowRight size={15} /></Link></div>
          <div className="mallow-malls">
            {malls.map(mall => <Link href={`/mall/${mall.id}`} data-testid={`card-mall-home-${mall.id}`} className="mallow-mall mallow-motion-swipe" key={mall.id} data-motion-revealed={quickMall===String(mall.id)}
                onPointerDown={e=>{suppress.current=false;swipe.current=e.pointerType==="touch"&&e.isPrimary?{id:e.pointerId,x:e.clientX,y:e.clientY,mall:String(mall.id)}:null}}
                onPointerCancel={()=>{swipe.current=null}}
                onPointerUp={e=>{const a=swipe.current;swipe.current=null;if(!a||a.id!==e.pointerId||a.mall!==String(mall.id))return;const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.5)return;suppress.current=true;setQuickMall(dx<0?a.mall:null)}}
                onClickCapture={e=>{if(suppress.current&&e.detail!==0){e.preventDefault();e.stopPropagation();suppress.current=false}}}>
              <MallPhoto src={mall.image} />
              <div><small>{mall.location} · {mall.distance}</small><strong>{mall.name}</strong></div><ArrowRight size={17} aria-hidden="true" />
            </Link>)}
          </div>
        </section>

        <section className="mallow-section" aria-labelledby="mallow-promotions">
          <div className="mallow-section-top"><div><p className="mallow-index">03 / DISCOVER OFFERS</p><h2 id="mallow-promotions">Worth a look.</h2></div><Link href="/promotions" data-testid="link-all-promotions">All offers <ArrowRight size={15} /></Link></div>
          <div className="mallow-promotions">
            {featured.map(promo => <Link href={`/store/${promo.storeId}`} className="mallow-promo" data-testid={`card-promo-${promo.id}`} key={promo.id}>
              <div className="mallow-promo-photo"><img src={promo.image} alt="" loading="lazy" /><span>{promo.discount}</span></div>
              <div><strong>{promo.storeName}</strong><small>{promo.title}</small></div>
            </Link>)}
          </div>
        </section>

        <section className="mallow-section mallow-utilities" aria-label="Visit planning">
          <Link href="/vouchers/wallet" data-testid="card-voucher-balance"><Ticket size={23} /><div><small>Sample voucher wallet</small><strong>Rp {balance.toLocaleString("id-ID")}</strong></div><ArrowRight size={17} /></Link>
          <Link href="/parking" data-testid="card-active-parking"><Car size={23} /><div><small>Parking walkthrough</small><strong>Try the demo</strong></div><ArrowRight size={17} /></Link>
        </section>
      </div>
    </div>
  );
}
