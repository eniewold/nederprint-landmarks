// Peter Wotkehof 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239017",
  origin: [128291.29,485730.87],
  groundHeight: 44.646,
  groundSamplePoints: [[-1.239,4.418],[-2.026,5.113]],
  groundNapM: 1.656,
  parts: [
  {
    vertices: [
      [1.427,5.389,-0.55],
      [5.19,2.092,-0.55],
      [-1.428,-5.39,-0.55],
      [-5.189,-2.093,-0.55],
      [0.0,-3.775,-0.55],
      [-3.443,-0.119,-0.55],
      [5.19,2.092,8.912],
      [1.427,5.389,9.008],
      [-3.443,-0.119,6.165],
      [-3.443,-0.119,8.886],
      [-5.189,-2.093,6.209],
      [-1.428,-5.39,6.246],
      [0.0,-3.775,6.21],
      [0.0,-3.775,8.781],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [10,3,2],
      [2,11,10],
      [4,12,2],
      [11,2,12],
      [13,8,12],
      [8,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.19,2.097],[1.426,5.394]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-23-amsterdam",
  name: "Peter Wotkehof 23",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000551/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
