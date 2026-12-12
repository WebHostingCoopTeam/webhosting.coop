/**
 * Website Building Tools icons: one inline SVG per label (browser,
 * blog pen, cart, forum bubbles, social people, wiki book) in the
 * legacy flat-circle style. The previous build reused dedicated-
 * hosting add-on art, so Blogs showed refresh arrows, Shopping Carts
 * a hard-drive platter, and Forums/Social Networks the same switch.
 */
const TOOLS: Record<string, { bg: string; paths: React.ReactNode }> = {
  websites: {
    bg: "#7fb069",
    paths: (
      <>
        <rect x="14" y="18" width="52" height="40" rx="4" fill="#fff" />
        <rect x="14" y="18" width="52" height="10" rx="4" fill="#31572c" />
        <circle cx="20" cy="23" r="2" fill="#fff" />
        <circle cx="27" cy="23" r="2" fill="#fff" />
        <rect x="20" y="34" width="24" height="4" fill="#90a4ae" />
        <rect x="20" y="42" width="40" height="4" fill="#cfd8dc" />
        <rect x="20" y="50" width="32" height="4" fill="#cfd8dc" />
      </>
    ),
  },
  blogs: {
    bg: "#5b7c99",
    paths: (
      <>
        <rect x="20" y="16" width="36" height="48" rx="3" fill="#fff" />
        <rect x="26" y="24" width="24" height="4" fill="#31572c" />
        <rect x="26" y="33" width="24" height="3" fill="#b0bec5" />
        <rect x="26" y="40" width="24" height="3" fill="#b0bec5" />
        <rect x="26" y="47" width="16" height="3" fill="#b0bec5" />
        <path d="M46 62 L62 46 L68 52 L52 68 L44 70 Z" fill="#f58220" />
        <path d="M62 46 L66 42 L72 48 L68 52 Z" fill="#37474f" />
      </>
    ),
  },
  carts: {
    bg: "#0c719e",
    paths: (
      <>
        <path
          d="M14 20 H22 L28 50 H58 L64 28 H24"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="62" r="5" fill="#f58220" />
        <circle cx="56" cy="62" r="5" fill="#f58220" />
      </>
    ),
  },
  forums: {
    bg: "#083f59",
    paths: (
      <>
        <path
          d="M16 22 h34 a4 4 0 0 1 4 4 v16 a4 4 0 0 1 -4 4 H32 L20 58 V46 h-4 a4 4 0 0 1 -4 -4 V26 a4 4 0 0 1 4 -4 Z"
          fill="#fff"
          transform="translate(2 0)"
        />
        <circle cx="27" cy="34" r="3.5" fill="#0c719e" />
        <circle cx="40" cy="34" r="3.5" fill="#f58220" />
        <circle cx="53" cy="34" r="3.5" fill="#0c719e" />
      </>
    ),
  },
  social: {
    bg: "#146c94",
    paths: (
      <>
        <circle cx="40" cy="28" r="9" fill="#fff" />
        <path d="M22 64 c0-12 8-18 18-18 s18 6 18 18 Z" fill="#fff" />
        <circle cx="18" cy="36" r="6" fill="#f4a259" />
        <path d="M6 60 c0-8 5-13 12-13 c3 0 6 1 8 3 c-4 2-6 6-6 10 Z" fill="#f4a259" />
        <circle cx="62" cy="36" r="6" fill="#f4a259" />
        <path d="M74 60 c0-8-5-13-12-13 c-3 0-6 1-8 3 c4 2 6 6 6 10 Z" fill="#f4a259" />
      </>
    ),
  },
  wikis: {
    bg: "#37474f",
    paths: (
      <>
        <path
          d="M40 24 C34 18 24 16 16 18 V60 C24 58 34 60 40 66 C46 60 56 58 64 60 V18 C56 16 46 18 40 24 Z"
          fill="#fff"
        />
        <path d="M40 24 V66" stroke="#90a4ae" strokeWidth="3" />
        <path d="M22 28 C27 27 32 28 36 30 M22 36 C27 35 32 36 36 38 M44 30 C48 28 53 27 58 28 M44 38 C48 36 53 35 58 36" stroke="#b0bec5" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
  },
};

export default function ToolIcon({ name }: { name: keyof typeof TOOLS }) {
  const tool = TOOLS[name];
  return (
    <svg
      viewBox="0 0 80 80"
      width="120"
      height="120"
      role="img"
      aria-hidden="true"
      style={{ maxWidth: "100%", height: "auto" }}
    >
      <circle cx="40" cy="40" r="38" fill={tool.bg} />
      {tool.paths}
    </svg>
  );
}
