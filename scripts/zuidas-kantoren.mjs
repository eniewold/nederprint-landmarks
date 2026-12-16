// Gebouwen op de Zuidas. Lokale maten in meters, z t.o.v. maaiveld.
// De objectbestanden bevatten de grondvlakken en afzonderlijke dakvlakken.
import { CrossSection, Manifold, dome, downFaces, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.65;
const lift = (section, lo, hi) => Manifold.extrude(section, hi - lo).translate([0, 0, lo]);

function volume({ rings, top, plane }) {
  const shape = new CrossSection(rings, "EvenOdd");
  const block = lift(shape, base, top);
  if (!plane) return block;
  // Houd z <= ax + by + c.
  const [a, b, c] = plane;
  const length = Math.hypot(a, b, 1);
  return block.trimByPlane([a / length, b / length, -1 / length], -c / length);
}

// De profielassen zijn diepte (positief naar binnen), hoogte en gevelrichting.
// Laat de bovenzijde van een nis over de hele diepte onder 45° uitlopen.
function recess(x, y, dx, dy, z, width, height, depth) {
  const outside = -0.28;
  const profile = new CrossSection([[
    [outside, 0], [depth, 0], [depth, height - 1.18 * depth], [outside, height - 1.18 * outside],
  ]]);
  return Manifold.extrude(profile, width).transform([
    -dy, dx, 0, 0, 0, 0, 1, 0, dx, dy, 0, 0, x, y, z, 1,
  ]);
}

export function windowCuts(shell, parts, { pitch, bay, sill, rhythm, start = 0 }, zones = [], survey) {
  // Houd per travee rekening met de eigen dakhoogte, ook bij schuine daken.
  function ceiling(x, y) {
    if (survey) return survey.heightAt(x, y);
    let h = 0;
    for (const { rings, top, plane, blind } of parts) {
      if (blind) continue;
      let inside = false;
      for (const ring of rings) {
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          const [a, b] = ring[i], [c, d] = ring[j];
          if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) inside = !inside;
        }
      }
      if (inside) h = Math.max(h, plane ? Math.min(top, plane[0]*x + plane[1]*y + plane[2]) : top);
    }
    return h;
  }
  const cuts = [];
  const top = shell.boundingBox().max[2];
  for (let z = start, floor = 0; z + 2.45 < top; floor++) {
    const step = !survey && floor === 0 && top > 12 ? Math.max(4.1, pitch) : pitch;
    // De doorsnede langs de buitengevel neemt ook hoven en terugsprongen mee.
    // Neem de doorsnede ter hoogte van het glas. Bij een terras midden
    // in een verdieping zou een doorsnede bij de vloer alleen de plint vinden.
    const outlines = shell.slice(z + step * 0.54).simplify(survey ? 0.19 : 0.09).toPolygons();
    for (const ring of outlines) {
      ring.forEach(([x, y], i) => {
        const [u, v] = ring[(i + 1) % ring.length];
        const length = Math.hypot(u - x, v - y);
        if (length < 2.12) return;
        const dx = (u - x) / length, dy = (v - y) / length;
        const zone = zones.find(zone => (x + u) / 2 < zone.westOf);
        const spacing = zone?.bay ?? bay;
        const repeat = zone?.rhythm ?? rhythm;
        const count = Math.max(1, Math.round((length - 1) / (floor || survey ? spacing : Math.max(4.4, spacing))));
        const span = (length - 1) / count;
        for (let j = 0; j < count; j++) {
          const entry = !survey && floor === 0 && start === 0 && length > 14 && j === Math.floor(count / 2);
          const pier = repeat && j % repeat === 0 && j > 0 ? 1.55 : 1;
          const offset = 0.5 + span * j + pier * 0.5;
          const mid = offset + (span - pier) / 2;
          if (survey?.isMeasured(x + dx * mid, y + dy * mid, z)) continue;
          const edge = (t, inset) => ceiling(x + dx * t - inset * dy, y + dy * t + inset * dx);
          const roof = Math.min(edge(offset, 0.3), edge(offset + span - pier, 0.3), edge(mid, 0.3));
          const foot = edge(mid, -0.32) || -1;
          const bottom = Math.max(foot - z + 0.32, entry ? 0.08 : floor ? (zone?.sill ?? sill) : 0.52);
          const height = Math.min(roof - z - 0.67, step - (entry ? 0.32 : 0.55)) - bottom;
          if (height < 1.13) continue;
          cuts.push(recess(x + dx * offset, y + dy * offset, dx, dy,
            z + bottom, span - pier, height, entry ? 0.84 : 0.4));
        }
      });
    }
    z += step;
  }
  return cuts;
}

// ING House rust op schuin uitlopende portalen. De puntbogen
// sluiten de ruimte tussen de voeten zonder vrijhangende vloerdelen.
function porticos() {
  const cuts = [];
  const opening = new CrossSection([[[-7, -1], [7, -1], [6.8, 2], [0, 9.7], [-6.8, 2]]]);
  cuts.push(Manifold.extrude(opening, 155).transform([
    0, 1, 0, 0,  0, 0, 1, 0,  1, 0, 0, 0,  -76, 0, 0, 1,
  ]));
  for (let x = -56; x <= 52; x += 13.5) {
    const arch = new CrossSection([[[-5, -1], [5, -1], [4, 5], [0, 10], [-4, 5]]]);
    cuts.push(Manifold.extrude(arch, 42).rotate([90, 0, 0]).translate([x, 21, 0]));
  }
  return cuts;
}

export async function office(spec, detailCuts) {
  const { slug, name, origin, degrees, nap, geoid, samples, ids, parts, facade,
    description, references, cupolas = [], columns = false } = spec;
  const shell = union(parts.map(volume));
  const cuts = windowCuts(shell, parts, facade, spec.facadeZones);
  if (columns) cuts.push(...porticos());
  if (detailCuts) cuts.push(...detailCuts({ base, CrossSection, Manifold, lift, recess }));
  // Terugliggende platte daken, met doorlopende borstwering rondom de opbouwen.
  for (const height of new Set(parts.filter(p => p.rim).map(p => p.top))) {
    const roof = shell.slice(height - 0.1).subtract(shell.slice(height + 0.1));
    const inset = roof.offset(-1.16, "Miter").simplify(0.08);
    if (!inset.isEmpty()) cuts.push(lift(inset, height - 0.93, height + 0.2));
  }
  // Grote technische dakopbouwen hebben aan weerszijden ventilatieroosters.
  for (const { rings, top, vents } of parts) {
    if (!vents) continue;
    const ring = new CrossSection(rings, "EvenOdd").toPolygons()[0];
    ring.forEach(([x, y], i) => {
      const [u, v] = ring[(i + 1) % ring.length];
      const length = Math.hypot(u-x, v-y);
      if (length < 5) return;
      const dx = (u-x)/length, dy = (v-y)/length;
      for (const offset of [1.9, 3.8]) {
        cuts.push(recess(x+dx, y+dy, dx, dy, top-offset, length-2, 1, 0.34));
      }
    });
  }
  const main = cuts.length ? shell.subtract(union(cuts)) : shell;
  const solid = union([main, ...cupolas.map(([x, y, r, z, rise]) =>
    dome([x, y], [[r, z - 0.16], [r, z], [r * 0.78, z + rise * 0.55],
      [r * 0.42, z + rise * 0.92], [0.5, z + rise]], r > 3 ? 20 : 12))]).simplify(0.004);
  const steep = downFaces(solid, base).filter(f => f.area > 0);
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || steep.length)
    throw new Error(JSON.stringify({ slug, status: solid.status(), parts: solid.decompose().length, steep }));
  const radians = degrees * Math.PI / 180;
  await writeLandmark({
    slug, nodes: [["building:" + slug, solid]], base,
    catalog: {
      name, origin, xAxis: [Math.cos(radians), Math.sin(radians)],
      groundHeight: +(nap + geoid).toFixed(3), groundOffsetMetres: -0.1,
      groundSamplePoints: samples, replacesBuildings: ids.map(id => "NL.IMBAG.Pand." + id),
      showcase: { place: "Amsterdam", category: "skyline", added: "2026-12-15" },
      description, realWorld: { groundNapM: nap, highestPointM: +solid.boundingBox().max[2].toFixed(2) },
      sources: [
        "https://service.pdok.nl/lv/bag/wfs/v2_0",
        "https://service.pdok.nl/rws/ahn/wcs/v1_0",
        "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
        "https://www.nsgi.nl/", ...references,
      ],
    },
  });
}
