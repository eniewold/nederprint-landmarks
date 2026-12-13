// Molensteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177917",
  origin: [121792.81,487410.43],
  groundHeight: 44.557,
  groundSamplePoints: [[2.398,5.638],[3.367,5.21],[1.428,6.065],[2.822,6.598]],
  groundNapM: 1.567,
  parts: [
  {
    vertices: [
      [-0.011,-5.422,-0.55],
      [-3.736,-3.354,-0.55],
      [-0.086,5.263,-0.55],
      [3.792,3.552,-0.55],
      [-3.192,-3.656,-0.55],
      [-3.355,-2.454,-0.55],
      [1.256,4.67,-0.55],
      [-2.822,-2.753,10.531],
      [-2.822,-2.753,9.245],
      [-2.822,-2.753,8.18],
      [-3.355,-2.454,7.475],
      [-3.355,-2.454,10.51],
      [-3.736,-3.354,11.864],
      [-0.086,5.263,7.477],
      [-3.192,-3.656,9.249],
      [-0.011,-5.422,9.126],
      [1.256,4.67,9.176],
      [3.792,3.552,9.08],
      [-3.192,-3.656,11.881],
      [-2.038,-3.193,9.215],
    ],
    faces: [
      [5,0,4],
      [4,1,5],
      [5,2,6],
      [0,5,3],
      [3,5,6],
      [10,11,8],
      [8,9,10],
      [7,8,11],
      [10,5,1],
      [10,12,11],
      [12,10,1],
      [10,2,5],
      [2,10,13],
      [15,4,0],
      [4,15,14],
      [2,13,6],
      [16,6,13],
      [6,16,17],
      [17,3,6],
      [14,1,4],
      [14,18,12],
      [1,14,12],
      [8,19,9],
      [8,7,14],
      [18,14,7],
      [3,17,0],
      [15,0,17],
      [9,19,16],
      [16,13,10],
      [10,9,16],
      [11,12,18],
      [18,7,11],
      [8,14,19],
      [17,16,19],
      [15,19,14],
      [15,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.791,3.547],[-0.086,5.258]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.54,0.72],[5.62,7.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.5,
    sill: true,
    ledge: 5.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-2-amsterdam",
  name: "Molensteeg 2 (Amsterdam)",
  description: "Molensteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
