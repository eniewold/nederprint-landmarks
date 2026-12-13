// Weesperplein 13–15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180444",
  origin: [122378.15,486119.58],
  groundHeight: 43.6,
  groundSamplePoints: [[-10.912,-3.529],[-9.824,-6.661],[-12.0,-0.396],[-11.904,-3.873]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [11.784,-3.33,-0.55],
      [-7.464,-9.348,-0.55],
      [-11.817,3.182,-0.55],
      [7.345,9.447,-0.55],
      [1.679,7.596,-0.55],
      [6.374,-5.022,-0.55],
      [7.842,-4.563,-0.55],
      [3.605,8.225,-0.55],
      [7.842,-4.563,7.292],
      [7.842,-4.563,5.341],
      [3.605,8.225,5.177],
      [3.605,8.225,7.352],
      [6.374,-5.022,7.665],
      [-7.464,-9.348,17.838],
      [6.374,-5.022,18.042],
      [1.679,7.596,7.844],
      [1.679,7.596,18.08],
      [11.784,-3.33,4.032],
      [7.345,9.447,3.93],
      [-11.817,3.182,17.88],
    ],
    faces: [
      [1,4,5],
      [4,1,2],
      [3,6,7],
      [6,3,0],
      [7,5,4],
      [5,7,6],
      [10,11,9],
      [8,9,11],
      [9,5,6],
      [9,8,12],
      [5,9,12],
      [12,1,5],
      [12,14,13],
      [1,12,13],
      [15,16,14],
      [14,12,15],
      [3,18,0],
      [17,0,18],
      [13,2,1],
      [2,13,19],
      [7,10,18],
      [18,3,7],
      [17,6,0],
      [6,17,9],
      [4,15,10],
      [10,7,4],
      [11,10,15],
      [2,19,15],
      [15,4,2],
      [16,15,19],
      [18,10,9],
      [9,17,18],
      [12,8,11],
      [11,15,12],
      [13,14,16],
      [16,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-11.813,3.179],[-7.461,-9.351]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.95,0.545],[5.03,7.39,0.545],[8.29,10.65,0.545],[11.55,13.91,0.545],[14.81,17.17,0.545]],
    depth: 0.41,
    arch: 0.35,
    crown: 17.81,
    sill: false,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "weesperplein-1315-amsterdam",
  name: "Weesperplein 13–15 (Amsterdam)",
  description: "Weesperplein 13–15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004834?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
