// Saenredamstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078655",
  origin: [120934.03,485453.34],
  groundHeight: 43.44,
  groundSamplePoints: [[-8.224,0.959],[-8.138,2.362],[-8.311,-0.445],[-9.272,1.024]],
  groundNapM: 0.45,
  courts: 0,
  parts: [
  {
    vertices: [
      [7.058,2.767,-0.55],
      [6.382,-3.914,-0.55],
      [-6.45,-2.647,-0.55],
      [-7.05,-1.948,-0.55],
      [-6.704,3.666,-0.55],
      [5.336,2.83,-0.55],
      [-6.45,-2.647,15.285],
      [5.336,2.83,15.279],
      [-6.704,3.666,15.302],
      [7.058,2.767,15.275],
      [-7.05,-1.948,15.288],
      [6.382,-3.914,15.259],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,5,0],
      [2,4,5],
      [4,8,7],
      [7,5,4],
      [5,7,9],
      [9,0,5],
      [10,4,3],
      [4,10,8],
      [6,3,2],
      [3,6,10],
      [11,2,1],
      [2,11,6],
      [0,9,11],
      [11,1,0],
      [10,6,8],
      [7,8,6],
      [11,9,7],
      [11,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.704,3.683],[-7.05,-1.931]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.6,4.28,0.72],[5.0,7.51,0.58],[8.41,10.92,0.58],[11.82,14.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.25,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "saenredamstraat-1-amsterdam",
  name: "Saenredamstraat 1",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03582/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
