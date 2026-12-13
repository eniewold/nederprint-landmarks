// Rembrandtplein 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178846",
  origin: [121615.28,486537.15],
  groundHeight: 44.472,
  groundSamplePoints: [[-2.382,8.338],[-0.274,8.803],[-4.491,7.872],[-2.609,9.363]],
  groundNapM: 1.482,
  parts: [
  {
    vertices: [
      [-6.307,6.078,-0.55],
      [2.127,7.939,-0.55],
      [6.265,-5.828,-0.55],
      [3.844,-6.559,-0.55],
      [-1.956,-8.226,-0.55],
      [4.969,-6.22,-0.55],
      [-2.487,-6.482,-0.55],
      [2.127,7.939,13.901],
      [-6.307,6.078,13.899],
      [-2.487,-6.482,7.974],
      [-2.487,-6.482,13.767],
      [-1.956,-8.226,7.822],
      [3.844,-6.559,7.338],
      [6.265,-5.828,13.756],
      [4.969,-6.22,13.755],
      [4.969,-6.22,7.245],
    ],
    faces: [
      [5,1,2],
      [1,3,6],
      [3,4,6],
      [1,6,0],
      [3,1,5],
      [0,8,1],
      [7,1,8],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [11,6,4],
      [6,11,9],
      [12,4,3],
      [4,12,11],
      [1,7,13],
      [13,2,1],
      [15,5,2],
      [15,13,14],
      [13,15,2],
      [15,3,5],
      [3,15,12],
      [14,9,15],
      [9,14,10],
      [11,12,9],
      [15,9,12],
      [7,8,10],
      [14,13,7],
      [7,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.125,7.95],[-6.308,6.089]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.28,0.515],[4.47,6.71,0.515],[7.72,9.97,0.515],[10.98,13.22,0.515]],
    depth: 0.41,
    arch: 0,
    crown: 13.86,
    sill: false,
    ledge: 3.8,
  },
  {
    line: [[-1.958,-8.214],[6.263,-5.817]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.6,0.511],[4.79,7.11,0.511]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rembrandtplein-42-amsterdam",
  name: "Rembrandtplein 42 (Amsterdam)",
  description: "Rembrandtplein 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004645?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
