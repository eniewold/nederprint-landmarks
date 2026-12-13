// Binnenstad van Amsterdam. Alle maten zijn lokale meters in RD-richting.
// De volgorde van een meetlijn loopt van links naar rechts vanaf de straat.
import { hull } from "./efteling-kit.mjs";
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";

function facade(side, face) {
  const { margin, depth, storeys, entrance, bays } = face;
  for (const [j, [low, high, ratio, count = bays, arch = 0]] of storeys.entries()) {
    // De pui kan een andere traveemaat hebben dan de bovenverdiepingen.
    const pitch = (side.width - 2 * margin) / count;
    for (let k = 0; k < count; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      const span = Math.min(pitch - 0.9, pitch * ratio);
      side.opening(x, span, door ? 0.12 : low, high, door ? depth + 0.12 : depth, arch);
      if (face.sill && j > 0) {
        const half = span / 2 + 0.12;
        side.band(x - half, x + half, low - 0.43, low - 0.07, 0.18);
      }
    }
  }
  for (const level of face.bands) {
    side.band(margin, side.width - margin, level - 0.61, level, 0.32);
  }
  if (face.pilasters) {
    side.pilasters(face.pilasters, 0.54, storeys.at(-1)[1] + 0.23, 0.91);
  }
  // Vrije vorm van de top volgt de gevel, ook als het dak terugligt.
  if (face.top) {
    const { center, eave, peak } = face.top;
    side.opening(center, 1.03, eave + 0.19, Math.min(peak - 0.49, eave + 2.21), 0.53);
  }
}

export async function cityBlock(survey, facades, roof, metadata) {
  const additions = roof.map(({ points }) => hull(points));
  const body = additions.length ? closeRoofContacts(survey, additions) : survey;
  const building = rokinBuilding({ ...body, ring: facades.flatMap(({ line }) => line) });
  facades.forEach((face, i) => facade(building.wall(2 * i, 2 * i + 1), face));
  const { slug, name, description, references } = metadata;
  await building.save(slug, name, description, references);
}
