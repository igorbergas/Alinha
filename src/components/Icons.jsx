// Ícones SVG simples (traço) usados na interface. Apenas visual.
function Ico({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconCalendar = (p) => (
  <Ico {...p}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></Ico>
);
export const IconCheck = (p) => <Ico {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Ico>;
export const IconCheckCircle = (p) => (
  <Ico {...p}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.8 2.8L16 9.5" /></Ico>
);
export const IconX = (p) => <Ico {...p}><path d="M6 6l12 12M18 6L6 18" /></Ico>;
export const IconClock = (p) => <Ico {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Ico>;
export const IconUsers = (p) => (
  <Ico {...p}>
    <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5" />
    <circle cx="17" cy="9" r="2.5" /><path d="M17.5 14.5c2.2.3 3.6 1.9 4 4.5" />
  </Ico>
);
export const IconUser = (p) => (
  <Ico {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c.8-4.2 4-6 8-6s7.2 1.8 8 6" /></Ico>
);
export const IconLogin = (p) => (
  <Ico {...p}><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 8l4 4-4 4M14 12H4" /></Ico>
);
export const IconLogout = (p) => (
  <Ico {...p}><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9" /></Ico>
);
export const IconHeart = (p) => (
  <Ico {...p}>
    <path d="M12 20s-7.5-4.6-9-9.5C2 7 4.5 4.5 7.5 4.5c1.9 0 3.4 1 4.5 2.6 1.1-1.6 2.6-2.6 4.5-2.6 3 0 5.5 2.5 4.5 6C19.5 15.4 12 20 12 20z" />
  </Ico>
);
export const IconShield = (p) => (
  <Ico {...p}><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" /><path d="M9 12l2.2 2.2L15.5 10" /></Ico>
);
export const IconRun = (p) => (
  <Ico {...p}>
    <circle cx="14.5" cy="4.5" r="2" /><path d="M9 21l3-6 3 2.5V21M12 15l-1.2-5 4-2 3 3M10.8 10L7.5 12" />
  </Ico>
);
export const IconSpine = (p) => (
  <Ico {...p}>
    <rect x="8.5" y="2.5" width="7" height="3.6" rx="1.8" /><rect x="8" y="7.3" width="8" height="3.6" rx="1.8" />
    <rect x="7.5" y="12.1" width="9" height="3.6" rx="1.8" /><rect x="8" y="16.9" width="8" height="3.6" rx="1.8" />
  </Ico>
);
export const IconClipboard = (p) => (
  <Ico {...p}><rect x="5" y="4" width="14" height="17" rx="2.5" /><path d="M9 4h6v3H9zM9 12h6M9 16h4" /></Ico>
);
export const IconRefresh = (p) => <Ico {...p}><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" /></Ico>;
export const IconArrow = (p) => <Ico {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Ico>;
export const IconEdit = (p) => <Ico {...p}><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" /></Ico>;
export const IconTrash = (p) => (
  <Ico {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Ico>
);

// Ícone de serviço conforme o tipo de atendimento
export function IconServico({ tipo, ...p }) {
  if (tipo === "Avaliação") return <IconClipboard {...p} />;
  if (tipo === "Retorno") return <IconRefresh {...p} />;
  return <IconSpine {...p} />;
}

// Ilustração da coluna usada no destaque da Home
export function SpineArt() {
  const vertebras = Array.from({ length: 11 }, (_, i) => ({
    cy: 44 + i * 27,
    w: 40 + i * 3.6,
    cx: 170 + 9 * Math.sin(i * 0.55),
  }));
  return (
    <svg className="spine-art" viewBox="0 0 340 380" role="img" aria-label="Ilustração da coluna vertebral">
      <circle className="sp-bg" cx="170" cy="190" r="165" />
      <path className="sp-leaf" d="M20 330 C 40 270 100 250 150 262 C 140 320 80 360 20 330z" />
      <path className="sp-leaf2" d="M300 40 C 280 90 230 100 190 84 C 205 36 260 14 300 40z" />
      {vertebras.map((v, i) => (
        <g key={i}>
          {i > 0 && (
            <rect className="sp-disc" x={v.cx - v.w * 0.38} y={v.cy - 22} width={v.w * 0.76} height="8" rx="4" />
          )}
          <ellipse className="sp-wing" cx={v.cx - v.w * 0.62} cy={v.cy} rx={v.w * 0.22} ry="6" />
          <ellipse className="sp-wing" cx={v.cx + v.w * 0.62} cy={v.cy} rx={v.w * 0.22} ry="6" />
          <rect className="sp-v" x={v.cx - v.w / 2} y={v.cy - 10} width={v.w} height="20" rx="10" />
        </g>
      ))}
    </svg>
  );
}
