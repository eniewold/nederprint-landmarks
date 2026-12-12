// Van Suchtelen van de Haarestraat 114–120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075967",
  origin: [115053.68,485647.13],
  groundHeight: 42.052,
  groundSamplePoints: [[-6.111,-1.957],[-4.768,-6.139],[-7.454,2.226],[-7.11,-2.278]],
  groundNapM: -0.938,
  parts: [
  {
    vertices: [
      [5.105,0.22,-0.55],
      [7.364,-6.821,-0.55],
      [-2.139,-9.922,-0.55],
      [-7.512,6.809,-0.55],
      [2.025,9.815,-0.55],
      [4.286,2.772,-0.55],
      [5.143,3.046,-0.55],
      [5.962,0.496,-0.55],
      [4.286,2.772,14.462],
      [2.025,9.815,14.461],
      [5.143,3.046,14.453],
      [5.105,0.22,14.462],
      [5.962,0.496,14.454],
      [-7.512,6.809,14.551],
      [-2.139,-9.922,14.552],
      [7.364,-6.821,14.462],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,2,3],
      [5,7,0],
      [2,5,0],
      [4,9,5],
      [8,5,9],
      [5,8,10],
      [10,6,5],
      [12,0,7],
      [0,12,11],
      [6,10,7],
      [12,7,10],
      [13,3,2],
      [2,14,13],
      [3,13,9],
      [9,4,3],
      [15,2,1],
      [2,15,14],
      [0,11,15],
      [15,1,0],
      [13,14,8],
      [8,9,13],
      [12,10,8],
      [15,11,14],
      [12,8,11],
      [11,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.512,6.821],[-2.139,-9.909]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.74,0.72],[3.93,5.66,0.65],[6.67,8.39,0.65],[9.4,11.13,0.65],[12.14,13.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-suchtelen-van-de-haarestraat-114120-amsterdam",
  name: "Van Suchtelen van de Haarestraat 114–120",
  description: "De gevel aan de waterzijde is circa 17,57 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00682/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
