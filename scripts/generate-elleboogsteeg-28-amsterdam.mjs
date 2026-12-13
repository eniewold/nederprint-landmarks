// Elleboogsteeg 2–8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182539",
  origin: [121909.15,487643.68],
  groundHeight: 44.816,
  groundSamplePoints: [[-2.357,3.276],[1.106,5.338],[-5.82,1.215],[-2.894,4.179]],
  groundNapM: 1.826,
  parts: [
  {
    vertices: [
      [5.689,5.901,-0.55],
      [9.198,2.711,-0.55],
      [-5.733,-6.591,-0.55],
      [-8.593,-2.003,-0.55],
      [-4.854,0.146,-0.55],
      [5.258,6.242,-0.55],
      [-7.411,-3.9,-0.55],
      [6.849,4.847,-0.55],
      [6.849,4.847,14.607],
      [5.689,5.901,12.203],
      [9.198,2.711,14.736],
      [5.258,6.242,11.381],
      [-4.854,0.146,11.269],
      [-8.593,-2.003,11.084],
      [-5.733,-6.591,14.79],
      [-7.411,-3.9,14.654],
    ],
    faces: [
      [4,6,3],
      [4,5,0],
      [4,1,2],
      [4,2,6],
      [7,4,0],
      [1,4,7],
      [0,9,7],
      [8,7,9],
      [7,8,1],
      [10,1,8],
      [5,11,0],
      [9,0,11],
      [4,12,5],
      [11,5,12],
      [3,13,4],
      [12,4,13],
      [10,2,1],
      [2,10,14],
      [13,3,6],
      [6,15,13],
      [15,6,2],
      [2,14,15],
      [12,13,15],
      [9,11,12],
      [15,8,12],
      [9,12,8],
      [14,10,8],
      [8,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.259,6.239],[-8.592,-2.006]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.34,0.568],[5.42,7.91,0.568],[8.81,11.31,0.568]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.95,
    sill: true,
    ledge: 4.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "elleboogsteeg-28-amsterdam",
  name: "Elleboogsteeg 2–8 (Amsterdam)",
  description: "Elleboogsteeg 2–8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 7 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002826?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
