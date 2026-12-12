// Kloveniersburgwal 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171705",
  origin: [121749.77,487206.69],
  groundHeight: 43.687,
  groundSamplePoints: [[7.54,-2.887],[8.029,-2.071],[7.051,-3.703],[8.441,-3.426]],
  groundNapM: 0.697,
  parts: [
  {
    vertices: [
      [-6.483,-1.836,-0.55],
      [-2.155,5.017,-0.55],
      [7.36,-0.561,-0.55],
      [5.45,-3.711,-0.55],
      [5.405,-3.826,-0.55],
      [-0.095,-0.601,-0.55],
      [-2.267,-4.304,-0.55],
      [-0.509,-1.307,-0.55],
      [-4.979,-2.715,-0.55],
      [-2.155,5.017,12.62],
      [-6.483,-1.836,12.44],
      [-4.979,-2.715,17.0],
      [-4.979,-2.715,12.437],
      [-2.267,-4.304,15.387],
      [5.45,-3.711,12.521],
      [7.36,-0.561,12.603],
      [-0.509,-1.307,12.51],
      [-0.509,-1.307,15.438],
      [-0.095,-0.601,12.528],
      [5.405,-3.826,12.518],
    ],
    faces: [
      [5,2,3],
      [3,4,5],
      [8,7,6],
      [5,0,1],
      [2,5,1],
      [7,8,5],
      [0,5,8],
      [10,1,0],
      [1,10,9],
      [12,8,6],
      [12,13,11],
      [13,12,6],
      [12,0,8],
      [0,12,10],
      [2,15,14],
      [14,3,2],
      [1,9,15],
      [15,2,1],
      [16,17,13],
      [6,7,16],
      [16,13,6],
      [12,11,17],
      [17,16,12],
      [5,18,16],
      [16,7,5],
      [19,5,4],
      [5,19,18],
      [3,14,19],
      [19,4,3],
      [11,13,17],
      [12,16,18],
      [9,10,18],
      [14,15,18],
      [18,19,14],
      [12,18,10],
      [9,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.404,-3.826],[7.359,-0.561]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.32,0.58],[7.22,9.09,0.58],[9.99,11.86,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.5,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-20-amsterdam",
  name: "Kloveniersburgwal 20",
  description: "De gevel aan de waterzijde is circa 3,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02948/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
