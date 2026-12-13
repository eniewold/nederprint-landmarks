// Reguliersbreestraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092750",
  origin: [121443.62,486626.61],
  groundHeight: 43.976,
  groundSamplePoints: [[-3.719,1.875],[-1.783,5.623],[-5.656,-1.873],[-4.652,2.357]],
  groundNapM: 0.986,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-4.7033,-3.111,14.7914],
      [-4.8178,-3.0559,14.7771],
      [-6.4376,-6.2307,14.755],
      [-6.4376,-6.2307,-0.55],
      [-4.8178,-3.0559,-0.55],
      [-4.7033,-3.111,-0.55],
      [6.2397,6.2754,15.3671],
      [6.2397,6.2754,-0.55],
      [-1.3397,-8.688,15.2582],
      [-1.3397,-8.688,-0.55],
      [1.3112,8.7622,14.8783],
      [1.3112,8.7622,-0.55],
      [6.1801,6.415,15.358],
      [6.1801,6.415,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,6],
      [7,9,3],
      [10,0,6],
      [7,5,11],
      [12,10,6],
      [7,11,13],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [11,5,10],
      [10,5,0],
      [7,13,6],
      [6,13,12],
      [13,11,12],
      [12,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.224,6.403],[1.353,8.751]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.12,0.585],[5.2,7.63,0.58],[8.53,10.96,0.58],[11.86,14.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.93,
    sill: true,
    ledge: 4.64,
  },
  {
    line: [[1.353,8.751],[-6.393,-6.241]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,4.08,0.53],[5.16,7.56,0.53],[8.46,10.85,0.53],[11.75,14.15,0.53]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersbreestraat-24-amsterdam",
  name: "Reguliersbreestraat 24 (Amsterdam)",
  description: "Reguliersbreestraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01609/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004627?volgnummer=2"],
});
