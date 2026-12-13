// ARTIS · Oostelijk bijgebouw aan de vijver (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180498",
  origin: [123044.0,486596.26],
  groundHeight: 43.807,
  groundSamplePoints: [[1.521,2.911],[0.731,3.363],[2.311,2.458],[2.043,3.822]],
  groundNapM: 0.817,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.3822,0.8449,2.5749],
      [-0.7832,2.6555,2.6246],
      [-2.6698,-0.6508,4.443],
      [-2.6698,-0.6508,-0.55],
      [-0.7832,2.6555,-0.55],
      [2.3822,0.8449,-0.55],
      [2.0745,0.311,2.861],
      [2.0745,0.311,-0.55],
      [0.7516,-2.6157,4.3918],
      [2.3409,0.1566,2.8594],
      [2.3409,0.1566,-0.55],
      [0.7516,-2.6157,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,9],
      [10,11,3],
      [6,2,9],
      [10,3,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [3,11,2],
      [2,11,8],
      [11,10,8],
      [8,10,9],
      [10,7,9],
      [9,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.674,-0.653],[0.752,-2.62]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: 0,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[0.752,-2.62],[2.385,0.847]],
    storeys: [[0.73,2.7,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-0.785,2.656],[-2.674,-0.653]],
    storeys: [[0.73,2.72,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[2.385,0.847],[-0.785,2.656]],
    storeys: [[0.73,2.5,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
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
  "pand-12180498-amsterdam",
  "ARTIS · Oostelijk bijgebouw aan de vijver (Amsterdam)",
  "ARTIS · Oostelijk bijgebouw aan de vijver in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf"],
);
