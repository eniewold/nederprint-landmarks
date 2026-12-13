// Elandsstraat 170 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173538",
  origin: [120344.1,487036.15],
  groundHeight: 43.611,
  groundSamplePoints: [[3.137,3.718],[4.881,2.385],[4.096,4.145],[5.666,0.624]],
  groundNapM: 0.621,
  parts: [
  {
    vertices: [
      [4.26,-2.127,-0.55],
      [-2.051,-4.778,-0.55],
      [-3.413,-1.556,-0.55],
      [-2.005,-0.964,-0.55],
      [-3.721,2.883,-0.55],
      [1.12,4.916,-0.55],
      [-2.051,-4.778,11.912],
      [4.26,-2.127,11.891],
      [-3.721,2.883,12.012],
      [-2.005,-0.964,11.955],
      [1.12,4.916,11.996],
      [-3.413,-1.556,11.96],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,7],
      [7,0,5],
      [2,11,9],
      [9,3,2],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.259,-2.114],[1.119,4.929]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.31,0.587],[5.39,7.86,0.58],[8.76,11.23,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.87,
    sill: true,
    ledge: 4.83,
  },
  {
    line: [[-3.722,2.895],[-2.007,-0.952]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.33,0.72],[5.41,7.9,0.58],[8.8,11.29,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-170-amsterdam",
  name: "Elandsstraat 170 (Amsterdam)",
  description: "Elandsstraat 170 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
