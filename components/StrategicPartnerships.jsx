import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import Reveal from "./motion/Reveal";
import Stagger, { StaggerItem } from "./motion/Stagger";

const PARTNERS = [
  {
    name: "Fluidmecanica",
    href: "https://fluidmecanica.com/",
    domain: "FLUIDMECANICA.COM",
    logo: { src: "/assets/partner-logos/fluidmecanica_logo.png", width: 611, height: 152, className: "w-[270px]" },
    location: "Vigo, Spain",
    title: "Deck machinery & hydraulics",
    body: "A manufacturer of marine machinery, hydraulic controls and pneumatic equipment since 1977, producing and testing at its own factory in Vigo.",
    products: [
      "Steering gear",
      "Anchor windlasses",
      "Hydraulic cranes",
      "Capstans",
      "Fishing winches",
      "Hydraulic systems",
    ],
  },
  {
    name: "SELMA Ship Electric Marine Control",
    href: "https://www.selmacontrol.com/",
    domain: "SELMACONTROL.COM",
    logo: { src: "/assets/partner-logos/selma_logo.svg", width: 195, height: 64, className: "w-[210px]" },
    location: "Piraeus, Greece",
    title: "Marine automation & control",
    body: "Designs, develops and installs electrical, automation and control systems for ships worldwide. DPV Offshore is its authorized local representative in Sri Lanka.",
    products: [
      "Alarm monitoring",
      "Main switchboards",
      "Tank gauging",
      "Valve remote control",
      "Shaft power limitation",
      "Bridge watch alarm",
    ],
  },
];

export default function StrategicPartnerships() {
  return (
    <div id="partnerships" className="mt-24 scroll-mt-28">
      <Reveal as="p" className="font-poppins text-sm font-bold uppercase tracking-[0.15em] text-brand-orange">
        OUR STRATEGIC PARTNERSHIPS
      </Reveal>
      <div className="mt-3.5 flex flex-wrap items-end justify-between gap-8">
        <Reveal
          as="h3"
          className="max-w-[640px] font-poppins text-[clamp(28px,3vw,38px)] font-bold leading-tight tracking-[-0.03em] text-ink"
        >
          Specialist makers, close at hand.
        </Reveal>
        <Reveal as="p" className="max-w-[440px] text-base leading-[1.8] text-ink-secondary">
          We work with European manufacturers of deck machinery and marine
          automation, so owners calling Sri Lanka can start an enquiry here.
        </Reveal>
      </div>
      <Stagger className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
        {PARTNERS.map((p) => (
          <StaggerItem key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface-card transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-card-lg"
            >
              {/* Plate stays white in dark mode: both logos have dark lettering */}
              <div className="flex h-[150px] items-center justify-center border-b border-line bg-white px-8 sm:h-[170px]">
                <Image
                  src={p.logo.src}
                  alt={`${p.name} logo`}
                  width={p.logo.width}
                  height={p.logo.height}
                  className={`h-auto max-w-full ${p.logo.className}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
                  <MapPin size={16} className="flex-none text-brand-orange" aria-hidden="true" />
                  {p.location}
                </p>
                <h4 className="mt-3 font-poppins text-[22px] font-bold leading-tight text-ink">{p.title}</h4>
                <p className="mt-3 text-[15px] leading-[1.8] text-ink-secondary">{p.body}</p>
                <ul className="mb-8 mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {p.products.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-brand-purple dark:text-ink">
                      <span className="h-1.5 w-1.5 flex-none rounded-full bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center gap-2 font-dmsans text-xs font-bold tracking-[1.8px] text-brand-orange">
                  {p.domain}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
