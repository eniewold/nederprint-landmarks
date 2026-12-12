// Geveldetails voor het Stationseiland. Bouw in meters ten opzichte van NAP.
// Elke zichtzijde loopt van links naar rechts, met het interieur aan de linkerkant.
import { hull, rect, union, writeLandmark } from "./efteling-kit.mjs";

export function stationseiland(peil) {
  const basis = peil - 0.55;
  const massa = [], nissen = [];

  function gevel([x, y], [x1, y1]) {
    const breedte = Math.hypot(x1 - x, y1 - y);
    const dx = (x1 - x) / breedte, dy = (y1 - y) / breedte;
    const punt = (s, d, h) => [x + s * dx - d * dy, y + s * dy + d * dx, h];

    function venster(s, w, voet, kop, diepte = 0.39) {
      // Schuine dagkant boven de nis, ook voor de sterk verkleinde print.
      nissen.push(hull([-0.95, diepte].flatMap(d =>
        rect(s - w / 2, voet, s + w / 2, kop - 1.29 * d).map(([u, h]) => punt(u, d, h))
      )));
    }

    function rij(aantal, voet, kop, deel = 0.68, diepte = 0.39) {
      const stap = breedte / aantal;
      for (let i = 0; i < aantal; i++) venster((i + 0.5) * stap, stap * deel, voet, kop, diepte);
    }

    function lijst(kop, sprong = 0.3, dikte = 0.21, van = 0.03, tot = breedte - 0.03) {
      massa.push(hull([-sprong, 0.38].flatMap(d =>
        rect(van, kop - dikte - 1.3 * (d + sprong), tot, kop).map(([u, h]) => punt(u, d, h))
      )));
    }

    return { breedte, venster, rij, lijst };
  }

  async function schrijf(slug, catalog, naam) {
    const model = union(massa).subtract(union(nissen)).simplify(0.0007);
    if (model.status() !== "NoError" || model.decompose().length !== 1) {
      throw new Error(`${slug}: ${model.status()}, ${model.decompose().length} delen`);
    }
    const nodes = [[`building:${naam}`, model.translate([0, 0, -peil])]];
    await writeLandmark({
      slug, catalog: {
        ...catalog,
        realWorld: { groundNapM: peil, highestPointNapM: +model.boundingBox().max[2].toFixed(2) },
      },
      nodes, base: basis - peil, title: catalog.name,
    });
  }

  return { basis, massa, gevel, schrijf };
}
