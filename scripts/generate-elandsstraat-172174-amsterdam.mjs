// Elandsstraat 172–174 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168923",
  origin: [120348.1,487026.9],
  groundHeight: 43.544,
  groundSamplePoints: [[4.092,1.855],[5.051,2.283],[6.352,-0.632],[3.751,5.198]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [5.462,-4.537,-0.55],
      [-0.837,-7.534,-0.55],
      [-2.264,-4.253,-0.55],
      [-0.706,-3.599,-0.55],
      [-3.154,1.891,-0.55],
      [-4.656,1.26,-0.55],
      [-6.051,4.472,-0.55],
      [0.26,7.123,-0.55],
      [0.26,7.123,12.074],
      [-6.051,4.472,11.97],
      [-4.656,1.26,11.966],
      [-3.154,1.891,11.991],
      [-0.706,-3.599,11.985],
      [-2.264,-4.253,11.959],
      [-0.837,-7.534,11.955],
      [5.462,-4.537,12.06],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [4,7,0],
      [1,3,0],
      [7,4,6],
      [0,3,4],
      [6,9,7],
      [8,7,9],
      [10,6,5],
      [6,10,9],
      [10,5,4],
      [4,11,10],
      [12,4,3],
      [4,12,11],
      [2,13,3],
      [12,3,13],
      [14,1,0],
      [0,15,14],
      [14,2,1],
      [2,14,13],
      [7,8,15],
      [15,0,7],
      [13,14,12],
      [9,10,11],
      [15,8,11],
      [15,12,14],
      [9,11,8],
      [11,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.46,-4.525],[0.259,7.136]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,4.36,0.526],[5.44,7.96,0.526],[8.86,11.38,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.02,
    sill: true,
    ledge: 4.88,
  },
  {
    line: [[-3.154,1.9],[-0.724,-3.549]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.34,0.63],[5.42,7.92,0.58],[8.82,11.31,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-172174-amsterdam",
  name: "Elandsstraat 172–174 (Amsterdam)",
  description: "Elandsstraat 172–174 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
