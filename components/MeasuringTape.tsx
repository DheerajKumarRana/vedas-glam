/** A tailor's measuring tape. It carries the four steps of a made-to-measure order. */
export default function MeasuringTape() {
  return (
    <div className="tape" aria-hidden="true">
      {Array.from({ length: 48 }, (_, k) => (
        <span key={k}>{k + 1}</span>
      ))}
    </div>
  );
}
