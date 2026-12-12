"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, CarFront, Coins, Truck, type LucideIcon } from "lucide-react";
import { getJourneyScrollRange, getJourneyState } from "./journey-motion";
import SectionLabel from "./section-label";

const steps: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Choose", text: "Browse our stock.", icon: CarFront },
  { title: "Test Drive", text: "Book a viewing for the vehicle to ensure it is ready for you at our main site.", icon: CalendarDays },
  { title: "Finance", text: "Discuss finance options.", icon: Coins },
  { title: "Delivery", text: "Ask about delivery.", icon: Truck },
];
const horizontalStops = [[150, 150], [450, 110], [750, 150], [1050, 110]];
const verticalStops = [[60, 52], [60, 164], [60, 276], [60, 388]];
const desktopPath = "M150 150 C250 150 350 110 450 110 S650 150 750 150 S950 110 1050 110";
const mobilePath = "M60 52 C60 88 82 128 60 164 S38 240 60 276 S82 352 60 388";

function JourneyCar() {
  return <g className="journey-car-body" transform="translate(-51.2 -25.6) scale(.8)">
    <defs>
      <linearGradient id="journey-paint" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#344b43" /><stop offset=".3" stopColor="#12241e" /><stop offset=".66" stopColor="#07130f" /><stop offset="1" stopColor="#2b4036" /></linearGradient>
      <linearGradient id="journey-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#afc6bf" /><stop offset=".45" stopColor="#617e77" /><stop offset="1" stopColor="#263f37" /></linearGradient>
      <filter id="journey-car-shadow" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <g className="journey-speed-lines" stroke="#6c9660" strokeWidth="2" strokeLinecap="round"><path d="M-17 22H-3" /><path d="M-26 32H-6" /><path d="M-17 42H-3" /></g>
    <ellipse cx="66" cy="35" rx="61" ry="24" fill="#0d281b" opacity=".24" filter="url(#journey-car-shadow)" />
    <g fill="#111a15"><rect x="25" y="5" width="22" height="10" rx="3" /><rect x="84" y="5" width="22" height="10" rx="3" /><rect x="25" y="49" width="22" height="10" rx="3" /><rect x="84" y="49" width="22" height="10" rx="3" /></g>
    <path d="M10 23Q13 12 31 11H94Q113 12 120 22L123 29V36Q119 49 99 52H30Q13 51 9 42L7 34Z" fill="url(#journey-paint)" stroke="#0b1911" strokeWidth="1.6" />
    <path d="M17 20Q24 15 39 15H92Q108 16 115 23M16 44Q25 49 40 49H93Q107 48 115 41" fill="none" stroke="#afc0af" strokeWidth="1" opacity=".8" />
    <path d="M35 18L48 16H79L93 21V43L79 48H48L35 44Z" fill="#091d16" stroke="#a4b7a8" strokeWidth="1" />
    <path d="M80 18L94 22V42L80 46L84 32Z" fill="url(#journey-glass)" />
    <path d="M36 20L46 17L43 31L46 47L36 44Z" fill="url(#journey-glass)" />
    <path d="M48 18H77L80 24H46ZM46 40H80L77 46H48Z" fill="#74938b" opacity=".5" />
    <rect x="47" y="24" width="33" height="16" rx="5" fill="#152d24" />
    <path d="M99 21Q110 23 115 28M99 43Q110 41 115 36" fill="none" stroke="#81998a" strokeWidth=".8" />
    <path d="M115 19L119 23M115 45L119 41" stroke="#fff5b8" strokeWidth="3" strokeLinecap="round" />
    <path d="M12 21L13 25M12 43L13 39" stroke="#d45832" strokeWidth="3" strokeLinecap="round" />
    <path d="M121 27V37" stroke="#c8d3c3" strokeWidth="1" /><path d="M9 28V36" stroke="#819584" strokeWidth="1" />
    <path d="M83 13L82 8H87L91 14M83 50L82 56H87L91 49" fill="#16291e" stroke="#839d87" strokeWidth=".7" />
  </g>;
}

export default function BuyingJourney({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const activeRef = useRef(0);
  const selectStep = useRef<((index: number) => void) | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const breakpoint = matchMedia("(max-width: 700px)");
    const sync = () => setVertical(breakpoint.matches);
    sync();
    breakpoint.addEventListener("change", sync);
    return () => breakpoint.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    const car = carRef.current;
    const trail = trailRef.current;
    const content = root?.querySelector<HTMLElement>(".journey-content");
    const sticky = root?.querySelector<HTMLElement>(".journey-sticky");
    if (!root || !path || !car || !trail || !content || !sticky) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let disposed = false;
    let previousPosition = -1;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const length = path.getTotalLength();
    root.dataset.enhanced = "true";
    trail.style.strokeDasharray = `${length} ${length}`;

    const draw = (position: number, nextStep: number, animate: boolean) => {
      const distance = length * position;
      const point = path.getPointAtLength(distance);
      const before = path.getPointAtLength(Math.max(0, distance - 2));
      const after = path.getPointAtLength(Math.min(length, distance + 2));
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      car.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      trail.style.strokeDashoffset = `${length * (1 - position)}`;
      if (animate && previousPosition >= 0 && Math.abs(position - previousPosition) > 0.0002) {
        car.classList.add("is-driving");
        clearTimeout(idle);
        idle = setTimeout(() => car.classList.remove("is-driving"), 130);
      }
      previousPosition = position;
      if (activeRef.current !== nextStep) {
        activeRef.current = nextStep;
        setActiveStep(nextStep);
      }
    };
    const render = () => {
      frame = 0;
      const padding = getComputedStyle(sticky);
      const fits = content.offsetHeight + parseFloat(padding.paddingTop) + parseFloat(padding.paddingBottom) <= innerHeight;
      root.dataset.layout = motion.matches ? "reduced" : fits ? "pinned" : "flow";
      if (motion.matches) {
        draw(activeRef.current / 3, activeRef.current, false);
        return;
      }
      const top = root.getBoundingClientRect().top;
      const buttons = root.querySelectorAll<HTMLButtonElement>(".journey-stop");
      const first = buttons[0].getBoundingClientRect();
      const last = buttons[buttons.length - 1].getBoundingClientRect();
      const range = getJourneyScrollRange({ sectionHeight: root.offsetHeight, viewportHeight: innerHeight, pinned: fits, firstStop: first.top + first.height / 2 - top, lastStop: last.top + last.height / 2 - top });
      const { position, activeStep: nextStep } = getJourneyState((-top - range.start) / range.distance);
      draw(position, nextStep, true);
    };
    selectStep.current = index => {
      if (motion.matches) { draw(index / 3, index, false); return; }
      const top = root.getBoundingClientRect().top;
      const buttons = root.querySelectorAll<HTMLButtonElement>(".journey-stop");
      const first = buttons[0].getBoundingClientRect();
      const last = buttons[buttons.length - 1].getBoundingClientRect();
      const range = getJourneyScrollRange({ sectionHeight: root.offsetHeight, viewportHeight: innerHeight, pinned: root.dataset.layout === "pinned", firstStop: first.top + first.height / 2 - top, lastStop: last.top + last.height / 2 - top });
      window.scrollTo({ top: top + scrollY + range.start + range.distance * index / 3, behavior: "smooth" });
    };
    const schedule = () => { if (!disposed && !frame && visible) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); });
    observer.observe(root);
    const resize = new ResizeObserver(schedule);
    resize.observe(content);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    schedule();
    void document.fonts.ready.then(schedule);
    return () => {
      disposed = true;
      selectStep.current = null;
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      observer.disconnect();
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [vertical]);

  function goToStep(index: number) {
    selectStep.current?.(index);
  }

  const stops = vertical ? verticalStops : horizontalStops;
  const route = vertical ? mobilePath : desktopPath;
  return <section ref={rootRef} id="process" className={`journey-section ${vertical ? "is-vertical" : ""}`} aria-labelledby="process-title">
    <div className="journey-sticky"><div className="container journey-content">
      <div className="journey-heading"><div className="journey-heading-top"><SectionLabel lead="How It">Works</SectionLabel><p className="journey-counter" aria-hidden="true"><strong>{String(activeStep + 1).padStart(2, "0")}</strong><span>/ 04</span></p></div><Heading id="process-title">Buying Your Next Car Is Simple</Heading></div>
      <div className="journey-scene">
        <svg className="journey-road" viewBox={vertical ? "0 0 120 448" : "0 0 1200 260"} preserveAspectRatio={vertical ? "none" : "xMidYMid meet"} fill="none" aria-hidden="true">
          <g className="journey-scenery" stroke="#b8c9a9" strokeWidth="1.3"><path d="M270 196V228M258 220H282" /><circle cx="270" cy="190" r="17" fill="#e4eddb" /><circle cx="258" cy="201" r="13" fill="#e4eddb" /><circle cx="281" cy="201" r="13" fill="#e4eddb" /><path d="M874 58V81M864 77H884" /><circle cx="874" cy="50" r="15" fill="#e4eddb" /><circle cx="864" cy="60" r="10" fill="#e4eddb" /><circle cx="884" cy="60" r="10" fill="#e4eddb" /></g>
          <path className="journey-road-edge" d={route} /><path className="journey-road-surface" d={route} /><path className="journey-road-centre" d={route} />
          <path ref={trailRef} className="journey-trail" d={route} />
          <path ref={pathRef} d={route} stroke="transparent" />
          {stops.map(([x, y], index) => <g key={index} className={`journey-marker ${index <= activeStep ? "is-reached" : ""}`}><circle cx={x} cy={y} r="18" /><circle cx={x} cy={y} r="6" /></g>)}
          {!vertical && <g className="journey-finish" transform="translate(1050 38)"><path d="M0 0V45" stroke="#376c31" strokeWidth="2" /><path d="M1 1H31V22H1Z" fill="#f9faf3" stroke="#376c31" /><path d="M1 1H11V8H1ZM21 1H31V8H21ZM11 8H21V15H11ZM1 15H11V22H1ZM21 15H31V22H21Z" fill="#376c31" /></g>}
          <g ref={carRef} className="journey-car" transform={vertical ? "translate(60 52) rotate(90)" : "translate(150 150)"}><JourneyCar /></g>
        </svg>
        <ol className="journey-steps" aria-label="Steps to buying your next car">{steps.map(({ title, text, icon: Icon }, index) => <li key={title} className={`journey-step ${index === activeStep ? "is-active" : ""} ${index < activeStep ? "is-complete" : ""}`}><button type="button" className="journey-stop" aria-current={index === activeStep ? "step" : undefined} aria-label={`Go to step ${index + 1}: ${title}`} onClick={() => goToStep(index)}><span className="journey-step-number">{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" /><span className="journey-step-title">{title}</span></button><p>{text}</p></li>)}</ol>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">Step {activeStep + 1} of 4: {steps[activeStep].title}</p>
    </div></div>
  </section>;
}
