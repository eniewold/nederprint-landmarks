// Peter Wotkehof 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239007",
  origin: [128243.39,485697.7],
  groundHeight: 43.543,
  groundSamplePoints: [[-4.443,-1.16],[-5.151,-1.936]],
  groundNapM: 0.553,
  parts: [
  {
    vertices: [
      [-5.386,1.523,-0.55],
      [-2.022,5.221,-0.55],
      [5.388,-1.532,-0.55],
      [2.025,-5.233,-0.55],
      [3.958,-0.228,-0.55],
      [0.572,-3.909,-0.55],
      [-2.022,5.221,9.988],
      [-5.386,1.523,10.124],
      [0.572,-3.909,7.239],
      [0.572,-3.909,10.022],
      [3.958,-0.228,7.212],
      [3.958,-0.228,9.886],
      [2.025,-5.233,7.314],
      [5.388,-1.532,7.285],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,11,8],
      [9,8,11],
      [8,5,3],
      [3,12,8],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [2,13,3],
      [12,3,13],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.022,5.226],[-5.387,1.527]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.31,0.65],[7.32,9.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.97,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-1-amsterdam",
  name: "Peter Wotkehof 1",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
