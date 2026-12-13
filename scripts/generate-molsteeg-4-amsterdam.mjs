// Molsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175582",
  origin: [121194.85,487491.86],
  groundHeight: 44.3,
  groundSamplePoints: [[-2.321,-4.53],[-3.339,-3.863],[-1.303,-5.198],[-2.897,-5.408]],
  groundNapM: 1.31,
  parts: [
  {
    vertices: [
      [-3.616,-2.08,-0.55],
      [0.372,5.214,-0.55],
      [2.831,3.764,-0.55],
      [1.381,1.09,-0.55],
      [3.086,0.106,-0.55],
      [0.457,-4.75,-0.55],
      [-3.581,-2.136,-0.55],
      [-0.679,-4.015,-0.55],
      [1.817,0.839,-0.55],
      [0.457,-4.75,11.604],
      [3.086,0.106,11.479],
      [-0.679,-4.015,14.105],
      [0.372,5.214,13.611],
      [-3.616,-2.08,13.432],
      [1.817,0.839,14.196],
      [2.831,3.764,14.162],
      [-3.581,-2.136,13.442],
      [1.381,1.09,14.098],
    ],
    faces: [
      [4,5,7],
      [3,6,0],
      [3,1,2],
      [8,4,7],
      [1,3,0],
      [3,8,7],
      [6,3,7],
      [4,10,5],
      [9,5,10],
      [9,7,5],
      [7,9,11],
      [13,1,0],
      [1,13,12],
      [8,14,10],
      [10,4,8],
      [1,12,2],
      [15,2,12],
      [13,0,6],
      [6,16,13],
      [2,15,17],
      [17,3,2],
      [3,17,8],
      [14,8,17],
      [16,6,7],
      [7,11,16],
      [13,16,17],
      [15,12,17],
      [11,14,17],
      [13,17,12],
      [11,17,16],
      [9,10,11],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.617,-2.066],[0.455,-4.737]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.64,0.529],[4.72,6.79,0.529],[7.69,9.76,0.529],[10.66,12.73,0.529]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.37,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "molsteeg-4-amsterdam",
  name: "Molsteeg 4 (Amsterdam)",
  description: "Molsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
