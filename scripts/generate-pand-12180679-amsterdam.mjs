// ARTIS · Laag verblijf bij de kassen (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180679",
  origin: [123162.23,486435.51],
  groundHeight: 43.803,
  groundSamplePoints: [[10.429,-1.277],[12.792,2.797],[8.067,-5.351],[11.338,-1.804]],
  groundNapM: 0.813,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-10.6946,-8.2271,3.5758],
      [-10.818,-8.4422,3.5753],
      [-3.7291,-12.5986,3.5739],
      [-3.7291,-12.5986,-0.55],
      [-10.818,-8.4422,-0.55],
      [-10.6946,-8.2271,-0.55],
      [4.4822,-8.7375,3.5815],
      [4.4822,-8.7375,-0.55],
      [-3.0426,-12.9178,3.5804],
      [-3.0426,-12.9178,-0.55],
      [13.9369,7.561,3.5752],
      [-3.0474,12.1562,3.5827],
      [-3.0474,12.1562,-0.55],
      [13.9369,7.561,-0.55],
      [-10.8687,-8.114,3.5769],
      [-10.8687,-8.114,-0.55],
      [-10.9177,-1.3659,3.5745],
      [-10.9177,-1.3659,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,6],
      [7,9,3],
      [6,10,11],
      [12,13,7],
      [14,6,11],
      [12,7,15],
      [11,16,14],
      [15,17,12],
      [14,0,6],
      [7,5,15],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [7,13,6],
      [6,13,10],
      [13,12,10],
      [10,12,11],
      [12,17,11],
      [11,17,16],
      [17,15,16],
      [16,15,14],
      [15,5,14],
      [14,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.482,-8.737],[13.936,7.559]],
    storeys: [[0.62,3.11,0.66]],
    bays: 5,
    arch: 0.64,
    entrance: 2,
    margin: 0.44,
    depth: 0.4,
    bands: [3.38],
    pilasters: 0,
  },
  {
    line: [[13.936,7.559],[-3.052,12.154]],
    storeys: [[0.62,3.11,0.66]],
    bays: 5,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.38],
    pilasters: 0,
  },
  {
    line: [[-3.052,12.154],[-10.917,-1.365]],
    storeys: [[0.62,3.11,0.66]],
    bays: 4,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.38],
    pilasters: 0,
  },
  {
    line: [[-10.814,-8.442],[-3.04,-12.917]],
    storeys: [[0.62,3.1,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.37],
    pilasters: 0,
  },
  {
    line: [[-3.04,-12.917],[4.482,-8.737]],
    storeys: [[0.62,3.11,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.38],
    pilasters: 0,
  },
  {
    line: [[-10.917,-1.365],[-10.814,-8.442]],
    storeys: [[0.62,3.11,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.38],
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
  "pand-12180679-amsterdam",
  "ARTIS · Laag verblijf bij de kassen (Amsterdam)",
  "ARTIS · Laag verblijf bij de kassen in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf"],
);
