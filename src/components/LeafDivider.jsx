// Signature motif: a single line-art coffee leaf with a center vein,
// echoing the plantation grounds the hotel is set in. Used as a
// recurring divider in place of generic numbered section markers.
export default function LeafDivider() {
  return (
    <div className="leaf-divider" aria-hidden="true">
      <svg viewBox="0 0 90 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 20 C 20 2, 70 2, 86 20 C 70 38, 20 38, 4 20 Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M6 20 H 84" stroke="currentColor" strokeWidth="0.9" />
        <path d="M25 20 L 20 12 M35 20 L 30 10 M45 20 L 40 8 M55 20 L 60 10 M65 20 L 70 12"
          stroke="currentColor" strokeWidth="0.7" />
      </svg>
    </div>
  );
}
