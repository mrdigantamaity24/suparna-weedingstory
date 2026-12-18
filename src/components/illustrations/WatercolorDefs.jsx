export function WatercolorDefs({ idPrefix = "wc" }) {
  return (
    <defs>
      <filter id={`${idPrefix}-watercolor-wash`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" />
      </filter>

      <filter id={`${idPrefix}-watercolor-soft`} x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>

      <filter id={`${idPrefix}-warm-glow`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}
