import { INSTAGRAM, STORE, known } from "@/lib/store";

/** One scrolling line. The text repeats so the loop has no gap; only the first copy is read out or focusable. */
export default function AnnouncementBar() {
  const copy = (k: number) => (
    <div className="announcement__copy" key={k} aria-hidden={k > 0}>
      <span>Every outfit stitched to your measurements</span>
      {known(STORE.phoneTel) ? (
        <a href={`tel:${STORE.phoneTel}`} tabIndex={k > 0 ? -1 : undefined}>
          Call {STORE.phoneDisplay}
        </a>
      ) : INSTAGRAM ? (
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" tabIndex={k > 0 ? -1 : undefined}>
          Follow @{STORE.instagram}
        </a>
      ) : (
        <a href={STORE.mapsLink} target="_blank" rel="noreferrer" tabIndex={k > 0 ? -1 : undefined}>
          Visit us in {STORE.area}
        </a>
      )}
      <span>Website preview for Vedas Glam, not live yet</span>
    </div>
  );
  return (
    <div className="announcement" role="region" aria-label="Announcements">
      <div className="announcement__track">{Array.from({ length: 8 }, (_, k) => copy(k))}</div>
    </div>
  );
}
