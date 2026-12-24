// Festive homepage dressing. Everything here is always in the HTML but hidden:
// the inline script in index.html adds the "festive" class to <html> until
// midnight at the end of 10 January 2027 (Melbourne time), and the `festive:`
// Tailwind variant (src/styles/theme.css) shows it. After that date visitors
// get the normal homepage with no redeploy. Safe to delete once it is over,
// along with public/festive-home/ and every `festive:` class.
import { Play } from "lucide-react";

const sans = "font-['Inter',sans-serif]";
const bulbColours = ["#ffc85c", "#92ad39", "#c8443a"];

function Swag() {
  return (
    <svg width="260" height="48" viewBox="0 0 260 48" className="shrink-0 overflow-visible">
      <path d="M0 0Q130 44 260 0" fill="none" stroke="#1d2720" strokeWidth="1.4" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        const x = 260 * t;
        const y = 88 * t * (1 - t);
        const colour = bulbColours[i % 3];
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y + 11}
              r="11"
              fill={colour}
              opacity=".18"
              className="festive-glow"
              style={{ animationDelay: `${-(i * 0.7) % 3}s` }}
            />
            <rect x={x - 2.5} y={y} width="5" height="5" fill="#1d2720" />
            <rect x={x - 4.5} y={y + 5} width="9" height="12" rx="4" fill={colour} />
          </g>
        );
      })}
    </svg>
  );
}

/** String of lights under the header, ending where the stage begins. */
export function FestiveLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 hidden h-14 w-full justify-center overflow-hidden festive:flex lg:w-[54%] lg:justify-end min-[1440px]:w-[calc(50%+57.6px)]"
    >
      {Array.from({ length: 10 }, (_, i) => <Swag key={i} />)}
    </div>
  );
}

/** Ribbon and bow that turn a green portrait square into a present. */
export function GiftWrap() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute inset-0 hidden size-full overflow-visible festive:block">
      <path d="M19 0h10v48H19zM0 19h48v10H0z" fill="#c8443a" />
      <path d="M24 0C12 0 2-5 3-14S18-22 24 0ZM24 0C36 0 46-5 45-14S30-22 24 0Z" fill="#c8443a" />
      <path d="M24-1C14-6 9-8 9-13M24-1C34-6 39-8 39-13" fill="none" stroke="#8f2c26" strokeWidth="1.8" />
      <circle cy="-2" cx="24" r="4" fill="#8f2c26" />
    </svg>
  );
}

// One capture of the show per panel shape. The number is height / width x 100.
// The image always spans the full panel width, so nobody gets cropped; taller
// panels are filled below it with the stage's own dark front colour.
const stage = (name: string) => `/festive-home/stage-${name}.webp`;
const stageSources = [
  ["(min-width:1340px) and (max-height:999px)", "124"],
  ["(min-width:1340px) and (max-height:1199px)", "140"],
  ["(min-width:1150px) and (max-height:1079px)", "140"],
  ["(min-width:1150px)", "165"],
  ["(min-width:1100px) and (max-height:1199px)", "165"],
  ["(min-width:1024px)", "190"],
  ["(min-width:640px)", "tablet"],
];

/** Takes the place of the hero photo and links to /festive-standup/. */
export function FestiveStage() {
  return (
    <a
      href="/festive-standup/"
      className="group relative hidden aspect-[390/620] overflow-hidden bg-[#031519] focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-[#ffc85c] festive:block sm:aspect-[840/600] lg:aspect-auto"
    >
      <picture>
        {stageSources.map(([media, name]) => <source key={name} media={media} srcSet={stage(name)} />)}
        <img
          src={stage("phone")}
          loading="lazy"
          alt="The Festive Stand-Up: the Grid Concepts team on stage, with Val in the spotlight saying “May your funnel be wide and your stakeholders few.”"
          className="absolute inset-x-0 top-0 h-auto w-full"
        />
      </picture>
      <span className={`${sans} absolute inset-x-0 bottom-[2.4%] flex items-center justify-center gap-5 px-6`}>
        <span className="inline-flex items-center gap-4 bg-[#ffc85c] px-6 py-3 text-[13px] font-semibold text-[#1d2720] transition group-hover:bg-white lg:py-4">
          Watch the show <Play size={14} fill="currentColor" aria-hidden="true" className="transition group-hover:translate-x-1" />
        </span>
        <span className="hidden text-[12px] leading-5 text-[#d5e0db] sm:block">
          Festive wishes and one-liners<br />from our team to yours.
        </span>
      </span>
    </a>
  );
}

export function FestiveOpenNote({ className = "" }: { className?: string }) {
  return (
    <p className={`${sans} hidden max-w-[510px] text-balance border-l-2 border-[#92ad39] pl-4 text-[14px] leading-6 text-[#3d473e] festive:block ${className}`}>
      <strong className="font-semibold text-[#1d2720]">We&rsquo;re open over the break.</strong> Our core team is still here, taking care of business.
    </p>
  );
}
