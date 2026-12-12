// Zeeburgerpad 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180828",
  origin: [123936.21,486662.72],
  groundHeight: 43.711,
  groundSamplePoints: [[5.416,11.873],[5.421,11.375]],
  groundNapM: 0.721,
  parts: [
  {
    vertices: [
      [4.82,-9.682,-0.55],
      [-5.351,-9.799,-0.55],
      [-5.516,6.32,-0.55],
      [-0.616,6.376,-0.55],
      [-0.662,10.777,-0.55],
      [-0.382,10.781,-0.55],
      [-0.398,12.326,-0.55],
      [4.062,12.367,-0.55],
      [4.083,10.374,-0.55],
      [4.614,10.38,-0.55],
      [4.82,-9.682,7.28],
      [4.083,10.374,7.3],
      [4.062,12.367,7.302],
      [4.614,10.38,7.3],
      [-0.398,12.326,7.299],
      [-0.382,10.781,7.297],
      [-0.662,10.777,7.297],
      [-0.616,6.376,7.293],
      [-5.516,6.32,7.29],
      [-5.351,-9.799,7.273],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [3,9,0],
      [1,3,0],
      [8,5,7],
      [9,3,8],
      [5,8,3],
      [7,12,11],
      [11,8,7],
      [8,11,13],
      [13,9,8],
      [6,14,7],
      [12,7,14],
      [15,6,5],
      [6,15,14],
      [4,16,15],
      [15,5,4],
      [17,4,3],
      [4,17,16],
      [2,18,3],
      [17,3,18],
      [19,2,1],
      [2,19,18],
      [9,13,10],
      [10,0,9],
      [19,1,0],
      [0,10,19],
      [17,18,19],
      [15,16,17],
      [12,14,15],
      [10,13,17],
      [17,19,10],
      [12,15,11],
      [11,17,13],
      [17,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.061,12.357],[-0.398,12.316]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.35,0.72],[4.54,6.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.26,
    sill: false,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-22-amsterdam",
  name: "Zeeburgerpad 22",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000180/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
