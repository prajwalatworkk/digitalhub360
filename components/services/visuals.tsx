import Image from "next/image";
import { Bell, CalendarCheck, Check, Heart, MapPin, MessageCircle, Phone, Search, Send, ShoppingBag, Star } from "lucide-react";
import type { ReactNode } from "react";
import { Clip } from "./clip";

/*
 * One picture per service. Each is drawn on a 340 x 200 stage that the section scales up
 * (.svc-stage in globals.css). Client work is real; the small app, chat, map and search
 * screens are plain examples and never name a client.
 */

const card = "absolute rounded-xl bg-white text-[#001d52] shadow-[0_10px_28px_rgba(16,32,96,0.18)]";

function PhoneFrame({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`absolute overflow-hidden rounded-[18px] border-[4px] border-[#001d52] bg-white shadow-[0_14px_34px_rgba(16,32,96,0.28)] ${className}`}>
      {children}
    </div>
  );
}

function Site({ name, className }: { name: string; className: string }) {
  return (
    <PhoneFrame className={`h-[236px] w-[118px] ${className}`}>
      <Image src={`/work/site-${name}.webp`} alt="" fill sizes="220px" className="object-cover object-top" />
    </PhoneFrame>
  );
}

function Poster({ src, className }: { src: string; className: string }) {
  return (
    <div className={`absolute overflow-hidden rounded-lg bg-white shadow-[0_12px_28px_rgba(16,32,96,0.28)] ${className}`}>
      <Image src={`/creatives/${src}.jpg`} alt="" fill sizes="240px" className="object-cover" />
    </div>
  );
}

const SearchBar = ({ children }: { children: ReactNode }) => (
  <div className={`${card} left-[20px] right-[20px] top-[14px] flex h-[36px] items-center gap-2 !rounded-full px-3.5 text-[13px] font-medium`}>
    <Search size={15} className="text-[#001d52]" /> {children}
  </div>
);

const Line = ({ w }: { w: string }) => <span className="block h-[7px] rounded-full bg-[#dde5f3]" style={{ width: w }} />;

const FiveStars = () => (
  <span className="flex gap-px text-[#f0941e]">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} size={11} fill="currentColor" strokeWidth={0} />
    ))}
  </span>
);

const visuals: Record<string, ReactNode> = {
  "website-development": (
    <>
      <Site name="sattva" className="left-[48px] top-[34px]" />
      <Site name="xcellent" className="left-[174px] top-[14px]" />
    </>
  ),
  "app-development": (
    <>
      <PhoneFrame className="left-[60px] top-[14px] h-[250px] w-[132px]">
        <div className="bg-[#001d52] px-3 pb-4 pt-5 text-white">
          <p className="text-[9px] opacity-80">Good morning</p>
          <p className="text-[13px] font-bold">Book a visit</p>
        </div>
        <div className="-mt-2 space-y-1.5 rounded-t-xl bg-white p-2.5">
          {["10:00 am", "11:30 am", "4:00 pm"].map((time, i) => (
            <p
              key={time}
              className={`flex items-center justify-between rounded-lg px-2.5 py-[7px] text-[10px] font-semibold ${i === 1 ? "bg-[#e8eef9] text-[#001d52]" : "bg-[#f1f5fb]"}`}
            >
              {time} {i === 1 && <Check size={11} strokeWidth={3} />}
            </p>
          ))}
          <p className="rounded-lg bg-[#f7981d] py-2 text-center text-[10px] font-bold">Confirm booking</p>
        </div>
      </PhoneFrame>
      <div className={`${card} left-[168px] top-[52px] flex w-[146px] items-center gap-2.5 p-2.5`}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8eef9] text-[#001d52]">
          <CalendarCheck size={17} />
        </span>
        <p className="text-[11px] font-bold leading-tight">
          Booking confirmed <span className="mt-0.5 block text-[10px] font-medium text-[#4d5a78]">Today, 11:30 am</span>
        </p>
      </div>
      <div className={`${card} left-[182px] top-[120px] flex w-[128px] items-center gap-2.5 p-2.5`}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8eef9] text-[#001d52]">
          <Bell size={17} />
        </span>
        <p className="text-[11px] font-bold leading-tight">Reminder sent</p>
      </div>
    </>
  ),
  "ecommerce-website": (
    <>
      <Site name="espoir" className="left-[66px] top-[14px]" />
      <div className={`${card} left-[162px] top-[74px] flex w-[142px] items-center gap-2.5 p-2.5`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8eef9] text-[#001d52]">
          <ShoppingBag size={18} />
        </span>
        <p className="text-[12px] font-bold leading-tight">
          New order <span className="mt-0.5 block text-[10px] font-medium text-[#4d5a78]">Paid online</span>
        </p>
      </div>
    </>
  ),
  "video-production": (
    <div className="absolute left-[22px] top-[16px] h-[168px] w-[296px] overflow-hidden rounded-xl shadow-[0_14px_34px_rgba(16,32,96,0.3)]">
      <Clip name="jr-enterprises" className="absolute inset-0 [&_*]:object-[50%_32%]" />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-6">
        <span className="h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
        <span className="h-[3px] flex-1 rounded-full bg-white/40">
          <span className="block h-full w-2/5 rounded-full bg-[#f7981d]" />
        </span>
      </div>
    </div>
  ),
  "reel-creation": (
    <>
      <div className="absolute left-[34px] top-[32px] h-[152px] w-[86px] overflow-hidden rounded-xl shadow-lg">
        <Image src="/videos/posters/edupyar.jpg" alt="" fill sizes="160px" className="object-cover" />
      </div>
      <div className="absolute left-[220px] top-[32px] h-[152px] w-[86px] overflow-hidden rounded-xl shadow-lg">
        <Image src="/videos/posters/boultar.jpg" alt="" fill sizes="160px" className="object-cover" />
      </div>
      <PhoneFrame className="left-[114px] top-[8px] h-[186px] w-[112px]">
        <Clip name="astro-siddhi" className="absolute inset-0" />
        <span className="absolute bottom-3 right-2 flex flex-col items-center gap-2.5 text-white drop-shadow">
          <Heart size={15} fill="#f0941e" strokeWidth={0} />
          <MessageCircle size={14} />
          <Send size={14} />
        </span>
      </PhoneFrame>
    </>
  ),
  "ai-video-ads": (
    <>
      <div className="absolute left-[176px] top-[8px] h-[184px] w-[106px] overflow-hidden rounded-xl shadow-[0_14px_34px_rgba(16,32,96,0.3)]">
        <Clip name="pets-unlimited" className="absolute inset-0" />
      </div>
      <div className={`${card} left-[26px] top-[36px] w-[136px] p-3`}>
        <p className="text-[10px] font-semibold text-[#4d5a78]">Your idea</p>
        <p className="mt-1 text-[12px] font-bold leading-snug">A pet carer visits a happy home with two dogs</p>
      </div>
      <div className={`${card} left-[48px] top-[132px] flex items-center gap-1.5 !rounded-full !bg-[#001d52] px-3 py-2 text-[11px] font-bold text-white`}>
        <Check size={13} strokeWidth={3} /> Video ready
      </div>
    </>
  ),
  "creative-design": (
    <>
      <Poster src="img-3562" className="left-[30px] top-[30px] h-[150px] w-[113px] -rotate-6" />
      <Poster src="img-3569" className="left-[196px] top-[30px] h-[150px] w-[120px] rotate-6" />
      <Poster src="img-3560" className="left-[103px] top-[10px] h-[178px] w-[142px]" />
    </>
  ),
  branding: (
    <>
      <div className={`${card} left-[24px] top-[26px] flex h-[104px] w-[176px] items-center justify-center`}>
        <Image src="/logo-site.png" alt="" width={339} height={108} className="h-auto w-[124px]" />
      </div>
      <div className={`${card} left-[214px] top-[26px] flex h-[104px] w-[102px] flex-col items-center justify-center !bg-[#001d52] text-white`}>
        <span className="font-display text-[40px] font-bold leading-none">Aa</span>
        <span className="mt-1.5 text-[10px] font-medium opacity-80">Your font</span>
      </div>
      <div className="absolute left-[24px] right-[24px] top-[144px] flex h-[38px] overflow-hidden rounded-xl shadow-[0_10px_28px_rgba(16,32,96,0.18)]">
        {["#001d52", "#003087", "#f7981d", "#a9c1ee", "#e8eef9"].map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
    </>
  ),
  "social-media-marketing": (
    <div className={`${card} left-[56px] top-[12px] w-[228px] overflow-hidden`}>
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#f7981d] via-[#e4405f] to-[#001d52]" />
        <span className="text-[12px] font-bold">yourbusiness</span>
        <span className="ml-auto rounded-md bg-[#001d52] px-3 py-1 text-[10px] font-bold text-white">Follow</span>
      </div>
      <div className="grid grid-cols-3 gap-[2px]">
        {["img-3566", "img-3565", "img-3568", "img-3561", "img-3564", "img-3567"].map((src) => (
          <span key={src} className="relative block h-[74px]">
            <Image src={`/creatives/${src}.jpg`} alt="" fill sizes="140px" className="object-cover" />
          </span>
        ))}
      </div>
    </div>
  ),
  "google-ads": (
    <>
      <SearchBar>interior designer near me</SearchBar>
      <div className={`${card} left-[20px] right-[20px] top-[60px] p-3.5`}>
        <p className="text-[10px] font-bold text-[#4d5a78]">Sponsored</p>
        <p className="mt-0.5 text-[15px] font-bold text-[#001d52]">Your business</p>
        <p className="text-[11px] text-[#4d5a78]">Shown first, right when they need you</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#e8eef9] px-3 py-1 text-[11px] font-bold text-[#001d52]">
          <Phone size={12} /> Call now
        </p>
      </div>
      <div className={`${card} left-[20px] right-[20px] top-[172px] space-y-1.5 p-3 opacity-70 !shadow-none`}>
        <Line w="55%" />
      </div>
    </>
  ),
  "digital-marketing-for-educational-institutes": (
    <>
      <div className="absolute left-[176px] top-[8px] h-[184px] w-[106px] overflow-hidden rounded-xl shadow-[0_14px_34px_rgba(16,32,96,0.3)]">
        <Clip name="grow-inn-steps" className="absolute inset-0" />
      </div>
      <div className={`${card} left-[26px] top-[36px] w-[138px] p-3`}>
        <p className="text-[10px] font-semibold text-[#4d5a78]">New enquiry</p>
        <p className="mt-1 text-[12px] font-bold leading-snug">Admission for my daughter, age 4</p>
      </div>
      <div className={`${card} left-[40px] top-[128px] flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold`}>
        <CalendarCheck size={16} /> School visit booked
      </div>
    </>
  ),
  "facebook-instagram-ads": (
    <>
      <div className={`${card} left-[74px] top-[10px] w-[164px] overflow-hidden`}>
        <p className="px-3 py-2 text-[11px] font-bold leading-tight">
          Your business <span className="block text-[9px] font-medium text-[#4d5a78]">Sponsored</span>
        </p>
        <span className="relative block h-[112px]">
          <Image src="/creatives/img-3565.jpg" alt="" fill sizes="280px" className="object-cover object-[50%_60%]" />
        </span>
        <p className="flex items-center justify-between px-3 py-2 text-[10px] font-bold">
          Send message <Send size={12} className="text-[#001d52]" />
        </p>
      </div>
      <div className={`${card} left-[212px] top-[120px] flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold`}>
        <Heart size={15} fill="#f0941e" strokeWidth={0} /> New message
      </div>
    </>
  ),
  seo: (
    <>
      <SearchBar>best dentist in Jayanagar</SearchBar>
      <div className={`${card} left-[20px] right-[20px] top-[62px] flex items-center gap-3 p-3`}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7981d] text-[15px] font-bold">1</span>
        <span>
          <span className="block text-[14px] font-bold text-[#001d52]">Your business</span>
          <span className="block text-[11px] text-[#4d5a78]">Top of the results, no ad needed</span>
        </span>
      </div>
      {[2, 3].map((n) => (
        <div
          key={n}
          className={`${card} left-[34px] right-[34px] flex items-center gap-3 px-3 py-2 opacity-75 !shadow-none`}
          style={{ top: n === 2 ? 126 : 164 }}
        >
          <span className="text-[12px] font-bold text-[#4d5a78]">{n}</span>
          <span className="flex-1 space-y-1">
            <Line w="60%" />
          </span>
        </div>
      ))}
    </>
  ),
  "local-seo": (
    <>
      <svg viewBox="0 0 340 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="14" y="12" width="312" height="176" rx="14" fill="#eef2e6" />
        <path d="M14 150 C90 130 130 188 220 160 S310 150 326 140 V174 a14 14 0 0 1 -14 14 H28 a14 14 0 0 1 -14 -14Z" fill="#bcd9f5" />
        <rect x="34" y="28" width="70" height="44" rx="6" fill="#cfe5bd" />
        <g stroke="#fff" strokeWidth="9" fill="none">
          <path d="M14 96 H326" />
          <path d="M126 12 V150" />
          <path d="M236 12 L212 160" />
          <path d="M126 52 H326" strokeWidth="5" />
        </g>
      </svg>
      {[
        [66, 104],
        [282, 60]
      ].map(([x, y]) => (
        <MapPin key={x} size={20} fill="#8d97b3" stroke="#fff" className="absolute" style={{ left: x, top: y }} />
      ))}
      <MapPin size={46} fill="#e4152f" stroke="#fff" strokeWidth={1.4} className="absolute left-[147px] top-[36px] drop-shadow-lg" />
      <div className={`${card} left-[88px] top-[92px] w-[166px] p-3`}>
        <p className="text-[13px] font-bold">Your shop</p>
        <p className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#001d52]">
          <FiveStars /> Open now
        </p>
        <p className="mt-2 flex gap-1.5 text-[10px] font-bold">
          <span className="rounded-full bg-[#001d52] px-2.5 py-1 text-white">Directions</span>
          <span className="rounded-full bg-[#e8eef9] px-2.5 py-1 text-[#001d52]">Call</span>
        </p>
      </div>
    </>
  ),
  "whatsapp-marketing": (
    <div className="absolute left-[46px] top-[14px] h-[172px] w-[248px] overflow-hidden rounded-xl bg-[#efe7dc] text-[#001d52] shadow-[0_14px_34px_rgba(16,32,96,0.22)]">
      <p className="bg-[#0b7a43] px-3.5 py-2 text-[12px] font-bold text-white">Your business</p>
      <div className="space-y-2 p-3 text-[12px] leading-snug">
        <p className="w-fit rounded-lg rounded-tl-none bg-white px-3 py-2">
          Hi, what is the price? <span className="ml-1 text-[9px] text-[#4d5a78]">11:42 pm</span>
        </p>
        <p className="ml-auto w-[82%] rounded-lg rounded-tr-none bg-[#d8f7c8] px-3 py-2">
          Hello! Here is our price list. Shall I book a visit for you?{" "}
          <span className="ml-1 text-[9px] text-[#4d5a78]">11:42 pm</span>
        </p>
      </div>
    </div>
  ),
  "automation-crm": (
    <div className={`${card} left-[26px] top-[16px] w-[288px] overflow-hidden`}>
      <p className="border-b border-[#e6eaf5] px-3.5 py-2.5 text-[12px] font-bold">Today&rsquo;s leads</p>
      {[
        ["From Instagram ad", "New", "#e8eef9", "#001d52"],
        ["From your website", "Call at 4 pm", "#e8eef9", "#001d52"],
        ["From WhatsApp", "Customer", "#e8eef9", "#001d52"]
      ].map(([from, status, bg, fg]) => (
        <p key={from} className="flex items-center gap-2.5 border-b border-[#eef1f9] px-3.5 py-[9px] text-[12px] font-medium last:border-0">
          <span className="h-6 w-6 rounded-full" style={{ background: bg }} />
          {from}
          <span className="ml-auto rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ background: bg, color: fg }}>
            {status}
          </span>
        </p>
      ))}
    </div>
  )
};

/** What the picture shows, for the small line under it. Only real client work is named. */
export const credits: Record<string, string> = {
  "website-development": "Sattva Saara, Xcellent Chairs",
  "ecommerce-website": "Espoir",
  "video-production": "JR Enterprises",
  "reel-creation": "EduVyapar, Astro Siddhi, Boultar",
  "ai-video-ads": "Pets Unlimited",
  "creative-design": "Vanatva, Zaveri Bros, Shrego"
};

export function ServiceVisual({ slug, group }: { slug: string; group: string }) {
  return (
    <div aria-hidden className={`svc-panel svc-${group}`}>
      <div className="svc-stage">{visuals[slug]}</div>
    </div>
  );
}
