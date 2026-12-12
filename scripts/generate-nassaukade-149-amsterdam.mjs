// Nassaukade 149 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161422",
  origin: [120032.11,487256.07],
  groundHeight: 44.026,
  groundSamplePoints: [[7.911,0.57],[8.064,-0.948],[7.759,2.089],[8.956,0.675]],
  groundNapM: 1.036,
  parts: [
  {
    vertices: [
      [6.873,-2.604,-0.55],
      [-6.081,-3.694,-0.55],
      [-6.739,2.842,-0.55],
      [6.264,3.47,-0.55],
      [5.206,3.418,-0.55],
      [5.717,-2.702,-0.55],
      [6.264,3.47,14.598],
      [5.206,3.418,17.125],
      [-6.081,-3.694,16.503],
      [5.717,-2.702,17.133],
      [6.873,-2.604,14.363],
      [-6.739,2.842,16.488],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.873,-2.601],[6.263,3.472]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.07,0.65],[10.08,12.03,0.65],[13.04,14.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.63,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-149-amsterdam",
  name: "Nassaukade 149",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01116/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
