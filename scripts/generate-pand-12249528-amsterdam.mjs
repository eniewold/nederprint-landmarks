// ARTIS · Klein middenpaviljoen (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012249528",
  origin: [122882.79,486522.79],
  groundHeight: 43.749,
  groundSamplePoints: [[-1.873,5.199],[1.09,5.274],[-4.837,5.124],[-1.9,6.249]],
  groundNapM: 0.759,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.9242,-5.7774,5.612],
      [7.3696,-1.5628,5.4934],
      [4.0442,4.0131,5.4979],
      [4.0442,4.0131,-0.55],
      [7.3696,-1.5628,-0.55],
      [-1.9242,-5.7774,-0.55],
      [-6.8386,3.4565,5.6066],
      [-6.8386,3.4565,-0.55],
      [-7.6724,3.4786,5.6199],
      [-7.6724,3.4786,-0.55],
      [-6.8174,3.7344,5.6077],
      [-6.8174,3.7344,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [10,6,2],
      [3,7,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
      [3,11,2],
      [2,11,10],
      [11,7,10],
      [10,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.044,4.009],[-7.674,3.474]],
    storeys: [[0.62,5.06,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.33],
    pilasters: 0,
  },
  {
    line: [[-7.674,3.474],[-1.926,-5.773]],
    storeys: [[0.62,5.14,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.41],
    pilasters: 0,
  },
  {
    line: [[-1.926,-5.773],[7.371,-1.565]],
    storeys: [[0.62,5.05,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.32],
    pilasters: 0,
  },
  {
    line: [[7.371,-1.565],[4.044,4.009]],
    storeys: [[0.62,5.03,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.3],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12249528-amsterdam",
  "ARTIS · Klein middenpaviljoen (Amsterdam)",
  "ARTIS · Klein middenpaviljoen in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf"],
);
