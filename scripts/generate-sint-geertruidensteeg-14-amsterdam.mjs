// Sint Geertruidensteeg 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179565",
  origin: [121325.5,487583.88],
  groundHeight: 43.669,
  groundSamplePoints: [[-0.852,3.659],[0.19,3.902],[-1.895,3.416],[-1.091,4.682]],
  groundNapM: 0.679,
  parts: [
  {
    vertices: [
      [-2.629,1.844,-0.55],
      [1.541,2.818,-0.55],
      [2.634,-1.868,-0.55],
      [-1.536,-2.842,-0.55],
      [-2.629,1.844,6.941],
      [1.541,2.818,6.882],
      [2.634,-1.868,6.945],
      [-1.536,-2.842,7.003],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,5],
      [5,1,0],
      [1,5,2],
      [6,2,5],
      [4,0,3],
      [3,7,4],
      [6,3,2],
      [3,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.539,2.831],[-2.63,1.858]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.86,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-geertruidensteeg-14-amsterdam",
  name: "Sint Geertruidensteeg 14 (Amsterdam)",
  description: "Sint Geertruidensteeg 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005011?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
