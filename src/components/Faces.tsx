/**
 * Portraits of the computer players at the card tables (Spades, Hearts): grown-up people
 * painted in a soft, illustrated style (shaded skin, layered hair, fine ink lines only for the
 * features) on a small ivory card with a brass rule, in keeping with the card faces.
 * Plain SVG, so they stay sharp at any size and need no image files.
 *
 * Each character is a recipe (skin, hair, face, clothes) drawn by the same hand, so the set
 * looks like one family of portraits. Players pick who sits at the table (CharacterPicker).
 */
import type { ReactNode } from "react";

const INK = "#3a2c24";
const PAPER = "#f8f2e4";
const BRASS = "#b8964e";

type Hair = "balding" | "updo" | "wavy" | "curlyBob" | "sidePart" | "long" | "crop" | "curlyLong";
type Clothes = "tweed" | "blouse" | "blazer" | "cardigan" | "jumper" | "vneck" | "polo" | "scarf";

interface Character {
  id: string;
  /**
   * A picture to use instead of the drawn portrait (public/characters/, e.g. an avatar from
   * Flaticon's Spring Avatars pack, credited on the About page).
   */
  image?: string;
  name: string;
  /** A few words for the picker. */
  about: string;
  skin: string;
  hair: Hair;
  hairColor: string;
  /** A lighter streak (Elena's grey). */
  streak?: string;
  brows: string;
  moustache?: string;
  beard?: string;
  glasses?: "round" | "square";
  earrings?: "pearl" | "hoop";
  lips: string;
  /** Lines of age: 0 none, 1 a few, 2 more. */
  age: 0 | 1 | 2;
  clothes: Clothes;
  cloth: string;
  /** Shirt, collar, scarf or necklace colour. */
  trim: string;
  /** Background wash behind the head. */
  wash: string;
}

export const CHARACTERS: Character[] = [
  { id: "robert", name: "Robert", about: "Retired teacher", skin: "#efcfb0", hair: "balding", hairColor: "#c9cacd", brows: "#a9a7a3", moustache: "#cfd0d2", glasses: "square", lips: "#b9786a", age: 2, clothes: "tweed", cloth: "#8b7556", trim: "#7a2c2c", wash: "#dfe6dc" },
  { id: "sophie", name: "Sophie", about: "Architect", skin: "#f0cdac", hair: "updo", hairColor: "#9a4a28", brows: "#7a3a1e", earrings: "pearl", lips: "#b8545c", age: 0, clothes: "blouse", cloth: "#efe5cf", trim: "#efe5cf", wash: "#e4dfee" },
  { id: "daniel", name: "Daniel", about: "Chef", skin: "#b07a56", hair: "wavy", hairColor: "#231b17", brows: "#231b17", beard: "#2c211c", lips: "#7e4a3c", age: 0, clothes: "blazer", cloth: "#34445f", trim: "#f3f1ea", wash: "#efe0cf" },
  { id: "margaret", name: "Margaret", about: "Bridge club champion", skin: "#f2d4bb", hair: "curlyBob", hairColor: "#cfcfd4", brows: "#bdb8b2", glasses: "round", lips: "#c07380", age: 2, clothes: "cardigan", cloth: "#8e7aa8", trim: "#f6f1e4", wash: "#f0e4e4" },
  { id: "james", name: "James", about: "Fisherman", skin: "#f1c7a6", hair: "sidePart", hairColor: "#b8692f", brows: "#9c5426", lips: "#b06a5c", age: 1, clothes: "jumper", cloth: "#3f6b4e", trim: "#e9e4d6", wash: "#dfe7ee" },
  { id: "priya", name: "Priya", about: "Doctor", skin: "#c8916a", hair: "long", hairColor: "#1d1714", brows: "#1d1714", earrings: "hoop", lips: "#9c4c4e", age: 0, clothes: "vneck", cloth: "#c99a2e", trim: "#c99a2e", wash: "#e5ecdf" },
  { id: "hiroshi", name: "Hiroshi", about: "Watchmaker", skin: "#ecc9a3", hair: "crop", hairColor: "#8f9194", brows: "#6f7174", glasses: "round", lips: "#b07766", age: 1, clothes: "polo", cloth: "#2d3e5c", trim: "#2d3e5c", wash: "#efe8d6" },
  { id: "elena", name: "Elena", about: "Painter", skin: "#e2b48e", hair: "curlyLong", hairColor: "#3a2620", streak: "#b9b2ad", brows: "#3a2620", earrings: "hoop", lips: "#a5434a", age: 1, clothes: "scarf", cloth: "#2f2f33", trim: "#b3322f", wash: "#efe2da" },
];

export const characterById = (id: string) => CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];

/** Default seats, left, across and right of you. */
export const DEFAULT_TABLE = ["robert", "sophie", "daniel"];

/** Darker or lighter version of a #rrggbb colour (amount −1 to 1). */
function tone(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

const thin = { stroke: INK, strokeWidth: 0.7, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

/** Hair behind the head (drawn before the face). */
function HairBack({ c }: { c: Character }) {
  const f = c.hairColor;
  switch (c.hair) {
    case "updo":
      return (
        <>
          <path d="M19.6 30c-1-9.6 4.6-16.4 12.4-16.4S45.4 20.4 44.4 30c1.2 3 .8 6.4-1 8.4-.8-4.4-1-7.6-2-10H22.6c-1 2.4-1.2 5.6-2 10-1.8-2-2.2-5.4-1-8.4z" fill={f} />
          <ellipse cx="38.5" cy="13.5" rx="5" ry="4.4" fill={f} />
          <path d="M35.5 12q3-1.8 6 .4" stroke={tone(f, 0.25)} strokeWidth=".8" fill="none" />
        </>
      );
    case "curlyBob":
      return <g fill={f}>{[[21, 24], [20, 31], [22, 37], [25, 18], [32, 15.5], [39, 18], [43, 24], [44, 31], [42, 37]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.2" />)}</g>;
    case "long":
      return <path d="M19 29c-.6-9.6 5-15.6 13-15.6S45.6 19.4 45 29l1.4 25H17.6z" fill={f} />;
    case "curlyLong":
      return (
        <g fill={f}>
          {[[20, 24], [19, 32], [19.5, 40], [21, 48], [26, 17], [32, 14.5], [38, 17], [44, 24], [45, 32], [44.5, 40], [43, 48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.6" />)}
        </g>
      );
    default:
      return null;
  }
}

/** Hair in front of the head (drawn after the face). */
function HairFront({ c }: { c: Character }) {
  const f = c.hairColor;
  const hi = tone(f, 0.3);
  switch (c.hair) {
    case "balding":
      return (
        <>
          <path d="M20.6 31c-1.6-5.4-.6-9.6 2.6-12 .6 3.4 1 6.6 1.2 10.6zM43.4 31c1.6-5.4.6-9.6-2.6-12-.6 3.4-1 6.6-1.2 10.6z" fill={f} />
          <path d="M28.6 17.4q3.4-1.2 6.8 0" stroke={tone(f, -0.15)} strokeWidth=".6" fill="none" />
        </>
      );
    case "updo":
      return (
        <>
          <path d="M20.8 29c-.4-8.4 4.2-13.6 11.2-13.6 5.4 0 9.8 3 11 8.2-4.6.2-10-1.8-13.2-5.2-1.6 4.2-4.8 7.6-9 10.6z" fill={f} />
          <path d="M26 19.6q2.4 3-1.2 7.2M22.4 31.4c-.8 3.2-.4 6 .8 8.2M41.8 30.4c.8 3.4.4 6.2-1 8.4" stroke={tone(f, -0.2)} strokeWidth=".7" fill="none" strokeLinecap="round" />
          <path d="M30 17.4q4-1.4 8 .4" stroke={hi} strokeWidth=".8" fill="none" strokeLinecap="round" />
        </>
      );
    case "wavy":
      return (
        <>
          <path d="M20.4 28.6c-1.4-8.6 3.6-15.2 11.6-15.2 8.4 0 13 6.4 11.6 15.2-.8-3.2-1.8-5.2-3.4-6.4-1.6 1.4-3.6 1.6-5.6.6-1.8 1.2-4 1.4-6 .4-1.8 1.2-4.2 1.4-5.6.4-1.2 1.2-2 2.8-2.6 5z" fill={f} />
          <path d="M25 17q2 1.6 1.4 4M30.6 15.2q2.2 1.8 1.6 4.6M36.2 15.8q1.8 1.8 1 4.4" stroke={hi} strokeWidth=".7" fill="none" strokeLinecap="round" />
        </>
      );
    case "curlyBob":
      return (
        <g fill={f}>
          {[[24, 19.5], [29, 17.5], [34.5, 17.5], [39.5, 19.5]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.8" />)}
          <path d="M25 19q1.4-1 2.8 0M33 17.4q1.4-1 2.8 0" stroke={tone(f, -0.12)} strokeWidth=".6" fill="none" />
        </g>
      );
    case "sidePart":
      return (
        <>
          <path d="M20.6 28.4c-1.2-8 3.4-13.6 11.4-13.6 7.6 0 12.2 5 11.6 12.4-1-2.4-2.2-4-3.6-5-3.6 1.2-9.4.8-13.6-2.4-1.6 2.6-3.6 5.4-5.8 8.6z" fill={f} />
          <path d="M26.8 19.8q5 2.8 12.4 1.8M29 16.6q4.6-1 9 1" stroke={hi} strokeWidth=".7" fill="none" strokeLinecap="round" />
        </>
      );
    case "long":
      return (
        <>
          <path d="M20.6 31c-1-9.6 3.8-15.4 11.4-15.4S44.4 21.4 43.4 31c-1.6-4.4-4-7.4-6.6-9.2-1.4 1.6-3 2.4-4.8 2.4-1.6-2-3.2-3-4.8-3.4-2.8 2-5 5.4-6.6 10.2z" fill={f} />
          <path d="M32 16.2v6.4M27 19.4q-3 3.6-4 9M37 19.4q3 3.6 4 9" stroke={hi} strokeWidth=".7" fill="none" strokeLinecap="round" />
        </>
      );
    case "crop":
      return (
        <>
          <path d="M20.8 27.6c-.8-7.6 3.8-12.4 11.2-12.4s12 4.8 11.2 12.4c-1-3-2.4-4.8-4.2-5.8-2 .6-4.4.8-7 .8s-5-.2-7-.8c-1.8 1-3.2 2.8-4.2 5.8z" fill={f} />
          <path d="M24 19.6l.6 1.4M27 18l.4 1.4M30.6 17.4v1.4M34 17.6l-.2 1.4M37.4 18.4l-.6 1.4M40.2 20l-.8 1.2" stroke={tone(f, 0.35)} strokeWidth=".6" strokeLinecap="round" />
        </>
      );
    case "curlyLong":
      return (
        <>
          <g fill={f}>
            {[[23.5, 20], [28.5, 17.4], [34, 17.2], [39.5, 19.6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" />)}
          </g>
          {c.streak && <path d="M34 15.2q4 1.6 5.4 5.8 1.6 4.6 3.8 7" stroke={c.streak} strokeWidth="1.8" fill="none" strokeLinecap="round" />}
        </>
      );
  }
}

/** Shoulders and clothes. */
function Clothes({ c }: { c: Character }) {
  const shade = tone(c.cloth, -0.22);
  const body = (
    <>
      <path d="M6 64c1.6-8.6 8-13.4 17-14.8h18c9 1.4 15.4 6.2 17 14.8z" fill={c.cloth} />
      <path d="M6 64c1.6-8.6 8-13.4 17-14.8M58 64c-1.6-8.6-8-13.4-17-14.8" stroke={shade} strokeWidth="1.4" fill="none" />
    </>
  );
  switch (c.clothes) {
    case "tweed":
      return (
        <>
          {body}
          <path d="M25 49.2l7 5 7-5 .6 14.8H24.4z" fill="#eef0f2" />
          <path d="M30.8 53.4h2.4l.8 2.8-2 7.8-2-7.8z" fill={c.trim} />
          <path d="M23 49.2l4 14.8M41 49.2l-4 14.8" stroke={shade} strokeWidth="1.6" />
          <path d="M11 59l2-2.4M14 60.4l2-2.4M50 57l2 2.4M53 58l2 2.4" stroke={tone(c.cloth, 0.25)} strokeWidth=".6" />
        </>
      );
    case "blouse":
      return (
        <>
          {body}
          <path d="M27.4 49.2l4.6 6.4 4.6-6.4z" fill={tone(c.skin, -0.12)} />
          <path d="M24.6 49.4l3 6.6 4.4-.4M39.4 49.4l-3 6.6-4.4-.4" stroke={shade} strokeWidth=".9" fill="none" strokeLinejoin="round" />
        </>
      );
    case "blazer":
      return (
        <>
          {body}
          <path d="M25 49.2l7 6 7-6-1 14.8H26z" fill={c.trim} />
          <path d="M28 50.4l4 5.4 4-5.4" fill={tone(c.skin, -0.12)} />
          <path d="M23 49.2l5 14.8M41 49.2l-5 14.8" stroke={shade} strokeWidth="1.6" />
        </>
      );
    case "cardigan":
      return (
        <>
          {body}
          <path d="M26.6 49.2h10.8l-1.6 14.8h-7.6z" fill={c.trim} />
          <path d="M26 50q6 4.2 12 0" stroke="#f4efe3" strokeWidth="1.6" strokeDasharray=".1 2.2" strokeLinecap="round" fill="none" />
          <path d="M26.4 49.2l2.2 14.8M37.6 49.2l-2.2 14.8" stroke={shade} strokeWidth="1.2" />
        </>
      );
    case "jumper":
      return (
        <>
          {body}
          <path d="M25.4 49.4q6.6 4.2 13.2 0" stroke={c.trim} strokeWidth="2" fill="none" />
          <path d="M12 58.6h6M46 58.6h6M13 61.4h5M46 61.4h5" stroke={tone(c.cloth, 0.2)} strokeWidth=".7" />
        </>
      );
    case "vneck":
      return (
        <>
          {body}
          <path d="M26.4 49.2l5.6 8 5.6-8z" fill={tone(c.skin, -0.1)} />
          <path d="M26.4 49.2l5.6 8 5.6-8" stroke={shade} strokeWidth="1" fill="none" />
        </>
      );
    case "polo":
      return (
        <>
          {body}
          <path d="M26 49.2l6 3.4 6-3.4-2.4 4.4-3.6-.6-3.6.6z" fill={tone(c.cloth, 0.15)} />
          <path d="M32 52.6v5M31.2 54.4h1.6" stroke={shade} strokeWidth=".8" />
        </>
      );
    case "scarf":
      return (
        <>
          {body}
          <path d="M24.6 48.6q7.4 4.6 14.8 0l1 3.2q-8.4 5-16.8 0z" fill={c.trim} />
          <path d="M34.6 52l2.6 9.4 2.6-.8-2-9.4z" fill={tone(c.trim, -0.12)} />
        </>
      );
  }
}

function Portrait({ c, uid }: { c: Character; uid: string }) {
  const shade = tone(c.skin, -0.16);
  const deep = tone(c.skin, -0.3);
  const glass = "#4a4038";
  const parts: ReactNode[] = [];
  if (c.age >= 1) parts.push(<path key="a1" d="M25.2 33.6q.6 2.4 2 3.6M38.8 33.6q-.6 2.4-2 3.6" {...thin} strokeWidth=".5" opacity=".45" />);
  if (c.age >= 2) parts.push(<path key="a2" d="M27.6 21q4.4-1 8.8 0M23.2 30.6l1.2.5M40.8 30.6l-1.2.5" {...thin} strokeWidth=".5" opacity=".4" />);
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-skin`} cx="45%" cy="38%" r="65%">
          <stop offset="0" stopColor={tone(c.skin, 0.12)} />
          <stop offset=".7" stopColor={c.skin} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <radialGradient id={`${uid}-wash`} cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor={tone(c.wash, 0.4)} />
          <stop offset="1" stopColor={c.wash} />
        </radialGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${uid}-wash)`} />
      <HairBack c={c} />
      <Clothes c={c} />
      {/* Neck, with the shadow under the jaw. */}
      <path d="M27 40v9.4l5 4.2 5-4.2V40z" fill={shade} />
      <path d="M27 42.4q5 3.4 10 0V40H27z" fill={deep} opacity=".5" />
      {/* Ears. */}
      <ellipse cx="20.6" cy="30.4" rx="2.3" ry="3.4" fill={shade} />
      <ellipse cx="43.4" cy="30.4" rx="2.3" ry="3.4" fill={shade} />
      {/* The face. */}
      <path d="M32 15.6c6.8 0 11.2 5.2 11.2 12.4 0 4.6-1.2 8.4-3.4 11-2.2 2.6-4.8 4-7.8 4s-5.6-1.4-7.8-4c-2.2-2.6-3.4-6.4-3.4-11 0-7.2 4.4-12.4 11.2-12.4z" fill={`url(#${uid}-skin)`} />
      {c.beard && <path d="M20.9 31c.6 7.4 4.8 12 11.1 12s10.5-4.6 11.1-12c-1.4 2.6-3 4-5 4.4-1.6-1.6-3.6-2.2-6.1-2.2s-4.5.6-6.1 2.2c-2-.4-3.6-1.8-5-4.4z" fill={c.beard} />}
      <HairFront c={c} />
      {/* Brows: tapered strokes. */}
      <path d="M23.8 25.4q3-1.9 6.2-.6l-.2.9q-2.8-.9-6 .4zM40.2 25.4q-3-1.9-6.2-.6l.2.9q2.8-.9 6 .4z" fill={c.brows} />
      {/* Eyes: a lid line and the iris. */}
      <path d="M24.8 28.8q2.2-1.9 4.6 0M34.6 28.8q2.2-1.9 4.6 0" {...thin} strokeWidth=".9" />
      <circle cx="27.1" cy="29.1" r=".95" fill={INK} />
      <circle cx="36.9" cy="29.1" r=".95" fill={INK} />
      <circle cx="27.4" cy="28.8" r=".3" fill="#fff" />
      <circle cx="37.2" cy="28.8" r=".3" fill="#fff" />
      {/* Nose: shadow down one side and the tip. */}
      <path d="M31.4 30c-.4 2-1.2 3.6-1.4 4.6.8.8 2.6.9 3.6.2" {...thin} strokeWidth=".6" opacity=".7" />
      <path d="M33.4 30.6c.6 1.6.8 3 .4 4.2" stroke={shade} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".7" />
      {/* Cheeks. */}
      <ellipse cx="25.6" cy="33.8" rx="2.4" ry="1.3" fill="#e08a7a" opacity=".2" />
      <ellipse cx="38.4" cy="33.8" rx="2.4" ry="1.3" fill="#e08a7a" opacity=".2" />
      {/* Mouth. */}
      {c.moustache && <path d="M27 37.4q2.6-2.4 5-1.4 2.4-1 5 1.4-2.6.8-5 0-2.4.8-5 0z" fill={c.moustache} />}
      <path d="M28.8 38.4q3.2 1.9 6.4 0-3.2.7-6.4 0z" fill={c.lips} stroke={c.lips} strokeWidth=".7" strokeLinejoin="round" />
      <path d="M28.6 38.3q3.4 1.5 6.8 0" {...thin} strokeWidth=".5" opacity=".6" />
      {parts}
      {c.glasses === "round" && (
        <g fill="#fff" fillOpacity=".18" stroke={glass} strokeWidth=".8">
          <circle cx="27.1" cy="29" r="3.3" />
          <circle cx="36.9" cy="29" r="3.3" />
          <path d="M30.4 28.6q1.6-.9 3.2 0M23.8 28.4l-2.8-.8M40.2 28.4l2.8-.8" fill="none" />
        </g>
      )}
      {c.glasses === "square" && (
        <g fill="#fff" fillOpacity=".18" stroke={glass} strokeWidth=".8">
          <rect x="23.2" y="26.4" width="7.6" height="5.4" rx="1.4" />
          <rect x="33.2" y="26.4" width="7.6" height="5.4" rx="1.4" />
          <path d="M30.8 28.6h2.4M23.2 28l-2.4-.8M40.8 28l2.4-.8" fill="none" />
        </g>
      )}
      {c.earrings === "pearl" && (
        <g fill="#f6f1e4" stroke="#c9bfa5" strokeWidth=".4">
          <circle cx="20.8" cy="34.6" r="1.2" />
          <circle cx="43.2" cy="34.6" r="1.2" />
        </g>
      )}
      {c.earrings === "hoop" && (
        <g fill="none" stroke="#d1aa4a" strokeWidth=".8">
          <circle cx="20.8" cy="35.4" r="1.6" />
          <circle cx="43.2" cy="35.4" r="1.6" />
        </g>
      )}
    </>
  );
}

/** A character's portrait: a small ivory card with a brass rule. */
export default function Face({ id, size }: { id: string; size: number }) {
  const c = characterById(id);
  const uid = `face-${c.id}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="face-card">
      <defs>
        <clipPath id={`${uid}-clip`}>
          <rect x="3" y="3" width="58" height="58" rx="9" />
        </clipPath>
        {/* Flaticon avatars are round: show just the circle (the corners may not be transparent). */}
        <clipPath id={`${uid}-round`}>
          <circle cx="32" cy="32" r="26.4" />
        </clipPath>
      </defs>
      <rect x="1.5" y="1.5" width="61" height="61" rx="10.5" fill={PAPER} stroke={BRASS} strokeWidth="3" />
      <g clipPath={`url(#${uid}-clip)`}>
        {c.image ? (
          <>
            <rect width="64" height="64" fill={PAPER} />
            <image href={c.image} x="4" y="4" width="56" height="56" clipPath={`url(#${uid}-round)`} preserveAspectRatio="xMidYMid slice" />
          </>
        ) : (
          <Portrait c={c} uid={uid} />
        )}
      </g>
      <rect x="4.5" y="4.5" width="55" height="55" rx="7.5" fill="none" stroke={BRASS} strokeWidth=".8" opacity=".6" />
    </svg>
  );
}
