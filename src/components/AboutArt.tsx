import type { ReactNode } from "react";

/*
 * Illustrations for /about, drawn in the site's one ink: cobalt, navy, white
 * and two cobalt tints. All decorative; the text beside each one says it.
 */
const ink = "var(--accent)";
const navy = "var(--foreground)";
const pale = "var(--on-ink)";
const mid = "#7f90da";
const white = "#ffffff";

function Art({
  box,
  className,
  children,
}: {
  box: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={box}
      className={className}
      fill="none"
      aria-hidden
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Three engineers, seen from behind, at a wall screen of the work. */
export function TeamArt({ className }: { className?: string }) {
  return (
    <Art box="0 0 640 540" className={className}>
      <rect width="640" height="540" rx="4" fill="var(--paper)" />

      {/* Wall screen */}
      <rect x="56" y="44" width="528" height="312" rx="6" fill={navy} />
      <rect x="68" y="56" width="504" height="288" rx="2" fill={white} />

      {/* Shield */}
      <rect x="80" y="68" width="152" height="126" fill={ink} />
      <path
        d="M156 86l36 13v27c0 24-15 39-36 48-21-9-36-24-36-48V99z"
        fill={white}
      />
      <path d="M140 128l12 12 22-24" stroke={ink} strokeWidth="7" />

      {/* Chart */}
      <rect x="244" y="68" width="152" height="126" fill={pale} />
      <path
        d="M264 176v-28h20v28zM296 176v-48h20v48zM328 176v-38h20v38z"
        fill={mid}
      />
      <path d="M360 176V96h20v80z" fill={ink} />

      {/* House */}
      <rect x="408" y="68" width="152" height="126" fill="var(--surface)" />
      <path d="M484 88l52 42h-10v46h-84v-46h-10z" fill={ink} />
      <path d="M472 176v-30h24v30z" fill={white} />

      {/* Code */}
      <rect x="80" y="206" width="236" height="126" fill={navy} />
      <path
        d="M100 230h60M120 250h92M120 270h54M100 290h38M100 310h84"
        stroke={mid}
        strokeWidth="7"
      />
      <path
        d="M172 230h44M224 250h40M186 270h86M150 290h70"
        stroke={white}
        strokeWidth="7"
      />

      {/* Contacts */}
      <rect x="328" y="206" width="232" height="126" fill="var(--surface)" />
      {[228, 262, 296].map((y, i) => (
        <g key={y}>
          <circle cx="356" cy={y + 6} r="11" fill={i === 1 ? ink : mid} />
          <path
            d={`M380 ${y + 1}h${[96, 124, 78][i]}`}
            stroke={navy}
            strokeWidth="6"
          />
          <path
            d={`M380 ${y + 13}h${[60, 72, 52][i]}`}
            stroke={pale}
            strokeWidth="6"
          />
        </g>
      ))}

      {/* Left: short hair */}
      <path
        d="M62 540v-46c0-34 26-56 60-56h52c34 0 60 22 60 56v46z"
        fill={mid}
      />
      <path d="M132 410h32v30c0 9-7 16-16 16s-16-7-16-16z" fill={white} />
      <path
        d="M112 384c0-24 15-40 36-40s36 16 36 40c0 22-15 40-36 40s-36-18-36-40z"
        fill={navy}
      />

      {/* Right: bun */}
      <path
        d="M406 540v-46c0-34 26-56 60-56h52c34 0 60 22 60 56v46z"
        fill={mid}
      />
      <path d="M476 410h32v30c0 9-7 16-16 16s-16-7-16-16z" fill={white} />
      <circle cx="492" cy="340" r="17" fill={navy} />
      <path
        d="M456 386c0-24 15-40 36-40s36 16 36 40c0 22-15 38-36 38s-36-16-36-38z"
        fill={navy}
      />

      {/* Middle, nearest: headphones */}
      <path
        d="M220 540v-34c0-38 28-62 66-62h68c38 0 66 24 66 62v34z"
        fill={ink}
      />
      <path d="M302 412h36v34c0 10-8 18-18 18s-18-8-18-18z" fill={white} />
      <path
        d="M279 382c0-28 17-46 41-46s41 18 41 46c0 26-17 46-41 46s-41-20-41-46z"
        fill={navy}
      />
      <path
        d="M274 384c0-34 19-55 46-55s46 21 46 55"
        stroke={white}
        strokeWidth="7"
      />
      <path
        d="M266 374h16v34h-16zM358 374h16v34h-16z"
        fill={white}
        stroke={navy}
        strokeWidth="3"
      />
    </Art>
  );
}

const spot = "0 0 200 160";

export function SecurityArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      <path
        d="M20 40h48M20 62h30M20 84h40M20 106h26M132 40h48M150 62h30M140 84h40M154 106h26"
        stroke={mid}
        strokeWidth="6"
      />
      <path
        d="M100 20l46 17v37c0 33-19 54-46 66-27-12-46-33-46-66V37z"
        fill={ink}
      />
      <path
        d="M100 58a14 14 0 0 1 8 25.500l5 24.500h-26l5-24.500a14 14 0 0 1 8-25.500z"
        fill={white}
      />
    </Art>
  );
}

export function CrmArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      <path
        d="M100 80L42 40M100 80l58-40M100 80l-58 40M100 80l58 40"
        stroke={navy}
        strokeWidth="3"
      />
      {[
        [42, 40],
        [158, 40],
        [42, 120],
        [158, 120],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="19" fill={i === 1 ? navy : mid} />
          <circle cx={x} cy={y - 5} r="6" fill={white} />
          <path d={`M${x - 11} ${y + 11}a11 9 0 0 1 22 0z`} fill={white} />
        </g>
      ))}
      <circle cx="100" cy="80" r="33" fill={ink} />
      <circle cx="100" cy="71" r="10" fill={white} />
      <path d="M81 98a19 15 0 0 1 38 0z" fill={white} />
    </Art>
  );
}

export function ErpArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      {/* Invoice */}
      <path d="M28 22h66v88l-11-8-11 8-11-8-11 8-11-8-11 8z" fill={white} />
      <path d="M40 40h42M40 54h28" stroke={mid} strokeWidth="6" />
      <path d="M40 72h42" stroke={ink} strokeWidth="6" />
      {/* Ledger bars */}
      <path
        d="M112 66V48h16v18zM134 66V34h16v32zM156 66V22h16v44z"
        fill={navy}
      />
      {/* Stock */}
      <path d="M108 82h64v56h-64z" fill={ink} />
      <path d="M132 82h16v22h-16z" fill={white} />
      <path d="M28 122h66v16H28z" fill={mid} />
    </Art>
  );
}

export function FullStackArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      <path d="M100 82l74 28-74 28-74-28z" fill={navy} />
      <path d="M100 54l74 28-74 28-74-28z" fill={mid} />
      <path d="M100 22l74 28-74 28-74-28z" fill={ink} />
      <path
        d="M84 41l-15 9 15 9M116 41l15 9-15 9M105 37l-10 26"
        stroke={white}
        strokeWidth="5"
      />
    </Art>
  );
}

export function AiAgentArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      {/* Clock face: the agent never clocks off */}
      <circle cx="100" cy="80" r="68" fill={white} />
      <path
        d="M100 16v12M100 132v12M36 80h12M152 80h12"
        stroke={mid}
        strokeWidth="6"
      />
      <path d="M100 52V36" stroke={navy} strokeWidth="5" />
      <circle cx="100" cy="35" r="6" fill={navy} />
      <path d="M50 74h12v26H50zM138 74h12v26h-12z" fill={navy} />
      <rect x="60" y="50" width="80" height="66" rx="10" fill={ink} />
      <rect x="70" y="64" width="60" height="28" rx="14" fill={white} />
      <circle cx="86" cy="78" r="6" fill={navy} />
      <circle cx="114" cy="78" r="6" fill={navy} />
      <path d="M86 103h28" stroke={white} strokeWidth="5" />
    </Art>
  );
}

export function AutomationArt({ className }: { className?: string }) {
  return (
    <Art box={spot} className={className}>
      <rect width="200" height="160" rx="4" fill="var(--paper)" />
      <path d="M46 68a56 56 0 0 1 101-20" stroke={navy} strokeWidth="8" />
      <path d="M154 92a56 56 0 0 1-101 20" stroke={navy} strokeWidth="8" />
      <path d="M160 30v32h-32z" fill={navy} />
      <path d="M40 130V98h32z" fill={navy} />
      {/* Gear: a dashed ring makes the teeth */}
      <circle
        cx="100"
        cy="80"
        r="31"
        stroke={ink}
        strokeWidth="12"
        strokeDasharray="12.17 12.17"
      />
      <circle cx="100" cy="80" r="27" fill={ink} />
      <circle cx="100" cy="80" r="11" fill={white} />
    </Art>
  );
}

const scene = "0 0 400 300";

export function SchoolArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 252h400v48H0z" fill={pale} />
      <path d="M200 28v52" stroke={navy} strokeWidth="5" />
      <path d="M202 30h44l-10 13 10 13h-44z" fill={ink} />
      <path d="M44 146h312v106H44z" fill={white} />
      <path d="M36 132h328v16H36z" fill={navy} />
      <path d="M200 70l76 58v124H124V128z" fill={ink} />
      <circle cx="200" cy="134" r="21" fill={white} />
      <path d="M200 121v14h10" stroke={navy} strokeWidth="5" />
      <path d="M176 252v-58h48v58z" fill={white} />
      <path d="M200 194v58" stroke={ink} strokeWidth="4" />
      <path
        d="M62 168h20v26H62zM92 168h20v26H92zM62 208h20v26H62zM92 208h20v26H92zM288 168h20v26h-20zM318 168h20v26h-20zM288 208h20v26h-20zM318 208h20v26h-20z"
        fill={mid}
      />
      <path d="M160 252h80l14 48H146z" fill={white} />
    </Art>
  );
}

export function RealEstateArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 252h400v48H0z" fill={pale} />
      {/* Tower */}
      <path d="M262 64h92v188h-92z" fill={mid} />
      <path
        d="M278 84h16v18h-16zM322 84h16v18h-16zM278 120h16v18h-16zM322 120h16v18h-16zM278 156h16v18h-16zM322 156h16v18h-16zM278 192h16v18h-16zM322 192h16v18h-16z"
        fill={white}
      />
      {/* House */}
      <path d="M58 156h176v96H58z" fill={white} />
      <path d="M146 74l112 88H34z" fill={ink} />
      <path d="M126 252v-58h40v58z" fill={navy} />
      <circle cx="157" cy="224" r="3.500" fill={white} />
      <path d="M76 180h32v30H76zM184 180h32v30h-32z" fill={mid} />
      <path d="M92 180v30M200 180v30" stroke={white} strokeWidth="4" />
      {/* Sign */}
      <path d="M246 212v64" stroke={navy} strokeWidth="6" />
      <path d="M249 216h70v36h-70z" fill={navy} />
      <path d="M260 234h30M298 234h10" stroke={white} strokeWidth="6" />
    </Art>
  );
}

export function PhotographyArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 252h400v48H0z" fill={pale} />
      <path d="M150 74l14-26h72l14 26z" fill={navy} />
      <path d="M82 60h40v16H82z" fill={navy} />
      <rect x="58" y="74" width="284" height="178" rx="8" fill={ink} />
      <path d="M58 104h284v14H58z" fill={navy} />
      <circle cx="200" cy="164" r="76" fill={white} />
      <circle cx="200" cy="164" r="62" fill={navy} />
      <circle cx="200" cy="164" r="42" fill={mid} />
      <circle cx="200" cy="164" r="22" fill={navy} />
      <path d="M172 152a30 30 0 0 1 18-16" stroke={white} strokeWidth="6" />
      <path d="M296 84h28v12h-28z" fill={white} />
      <circle cx="84" cy="90" r="6" fill={white} />
    </Art>
  );
}

export function DeliveryArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 236h400v64H0z" fill={pale} />
      <path
        d="M20 274h50M110 274h50M200 274h50M290 274h50"
        stroke={white}
        strokeWidth="6"
      />
      {/* Destination */}
      <path
        d="M330 34c20 0 34 14 34 33 0 24-34 53-34 53s-34-29-34-53c0-19 14-33 34-33z"
        fill={navy}
      />
      <circle cx="330" cy="67" r="13" fill={white} />
      {/* Van */}
      <path d="M46 92h178v138H46z" fill={ink} />
      <path d="M230 128h62l44 48v54H230z" fill={mid} />
      <path d="M248 144h36l28 32h-64z" fill={white} />
      <path d="M100 128h70v62h-70z" fill={white} />
      <path d="M127 128h16v22h-16z" fill={mid} />
      <path d="M38 218h306v14H38z" fill={navy} />
      <circle cx="104" cy="232" r="27" fill={navy} />
      <circle cx="104" cy="232" r="11" fill={white} />
      <circle cx="280" cy="232" r="27" fill={navy} />
      <circle cx="280" cy="232" r="11" fill={white} />
    </Art>
  );
}

export function ManufacturingArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 212h400v88H0z" fill={pale} />
      {/* Chimneys */}
      <circle cx="82" cy="42" r="13" fill={white} />
      <circle cx="104" cy="30" r="18" fill={white} />
      <path d="M60 64h30v80H60zM106 84h26v60h-26z" fill={navy} />
      {/* Saw-tooth roof */}
      <path d="M44 212v-84h84l72-46v46l72-46v46l72-46v130z" fill={ink} />
      <path
        d="M72 152h36v26H72zM138 152h36v26h-36zM204 152h36v26h-36zM270 152h36v26h-36z"
        fill={white}
      />
      {/* Conveyor */}
      <path d="M96 208h44v34H96zM258 208h44v34h-44z" fill={navy} />
      <path d="M172 196h56v46h-56z" fill={mid} />
      <path d="M193 196h14v16h-14z" fill={white} />
      <rect x="24" y="242" width="352" height="30" rx="15" fill={navy} />
      {[48, 109, 170, 230, 291, 352].map((x) => (
        <circle key={x} cx={x} cy="257" r="7" fill={white} />
      ))}
    </Art>
  );
}

export function TravelArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 252h400v48H0z" fill={pale} />
      {/* Route and plane */}
      <path
        d="M196 214c30-10 52-32 66-62"
        stroke={mid}
        strokeWidth="6"
        strokeDasharray="12 10"
      />
      <path
        d="M0-66c7 0 11 8 11 20v24l57 34v15L11 10v32l17 13v11L0 58l-28 8V55l17-13V10l-57 17V12l57-34v-24c0-12 4-20 11-20z"
        transform="translate(298 92) rotate(38)"
        fill={navy}
      />
      {/* Suitcase */}
      <path d="M92 104V72h56v32" stroke={navy} strokeWidth="10" />
      <rect x="48" y="102" width="144" height="150" rx="8" fill={ink} />
      <path d="M76 102h14v150H76zM150 102h14v150h-14z" fill={mid} />
      <rect x="102" y="142" width="36" height="46" rx="3" fill={white} />
      <path d="M110 156h20M110 170h12" stroke={ink} strokeWidth="5" />
      <path d="M64 252h20v10H64zM156 252h20v10h-20z" fill={navy} />
    </Art>
  );
}

export function ItArt({ className }: { className?: string }) {
  return (
    <Art box={scene} className={className}>
      <rect width="400" height="300" rx="4" fill="var(--paper)" />
      <path d="M0 252h400v48H0z" fill={pale} />
      {/* Server rack */}
      <path d="M52 44h116v208H52z" fill={navy} />
      {[60, 106, 152, 198].map((y, i) => (
        <g key={y}>
          <path d={`M66 ${y}h88v34H66z`} fill={i === 1 ? ink : mid} />
          <path d={`M76 ${y + 17}h36`} stroke={white} strokeWidth="6" />
          <circle cx="140" cy={y + 17} r="5" fill={white} />
        </g>
      ))}
      {/* Laptop */}
      <rect x="196" y="116" width="156" height="112" rx="6" fill={navy} />
      <path d="M206 126h136v92H206z" fill={white} />
      <path
        d="M246 152l-20 20 20 20M302 152l20 20-20 20M282 146l-16 52"
        stroke={ink}
        strokeWidth="8"
      />
      <path d="M174 228h200v12l-10 12H184l-10-12z" fill={ink} />
    </Art>
  );
}
