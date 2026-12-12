// Van Suchtelen van de Haarestraat 130–136 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098314",
  origin: [115042.97,485680.49],
  groundHeight: 42.034,
  groundSamplePoints: [[-6.111,-1.968],[-4.757,-6.185],[-7.466,2.249],[-7.111,-2.289]],
  groundNapM: -0.956,
  parts: [
  {
    vertices: [
      [5.172,2.965,-0.55],
      [5.996,0.395,-0.55],
      [5.14,0.119,-0.55],
      [7.398,-6.917,-0.55],
      [-2.117,-10.001,-0.55],
      [-7.535,6.867,-0.55],
      [1.998,9.908,-0.55],
      [4.314,2.69,-0.55],
      [-2.117,-10.001,14.578],
      [7.398,-6.917,14.487],
      [5.14,0.119,14.486],
      [4.314,2.69,14.485],
      [1.998,9.908,14.484],
      [5.172,2.965,14.477],
      [-7.535,6.867,14.574],
      [5.996,0.395,14.478],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [7,2,4],
      [9,4,3],
      [4,9,8],
      [2,10,3],
      [9,3,10],
      [6,12,7],
      [11,7,12],
      [7,11,13],
      [13,0,7],
      [14,5,4],
      [4,8,14],
      [5,14,12],
      [12,6,5],
      [15,2,1],
      [2,15,10],
      [0,13,1],
      [15,1,13],
      [8,9,10],
      [12,14,11],
      [15,13,11],
      [8,11,14],
      [10,15,11],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.535,6.879],[-2.117,-9.989]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.74,0.72],[3.93,5.66,0.65],[6.67,8.41,0.65],[9.42,11.15,0.65],[12.16,13.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.53,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-suchtelen-van-de-haarestraat-130136-amsterdam",
  name: "Van Suchtelen van de Haarestraat 130–136",
  description: "De gevel aan de waterzijde is circa 17,72 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00690/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
