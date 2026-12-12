// Polygoongracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224528",
  origin: [128733.79,485337.89],
  groundHeight: 43.248,
  groundSamplePoints: [[5.686,0.555],[-0.177,5.702]],
  groundNapM: 0.258,
  parts: [
  {
    vertices: [
      [-7.422,-4.575,-0.55],
      [1.146,5.18,-0.55],
      [3.588,7.934,-0.55],
      [7.423,4.572,-0.55],
      [-3.582,-7.946,-0.55],
      [0.779,-2.985,-0.55],
      [-4.076,-0.765,-0.55],
      [-3.582,-7.946,8.433],
      [0.779,-2.985,8.525],
      [-4.076,-0.765,11.526],
      [-4.076,-0.765,8.477],
      [0.779,-2.985,11.412],
      [3.588,7.934,11.527],
      [1.146,5.18,11.527],
      [7.423,4.572,11.414],
      [-7.422,-4.575,8.407],
    ],
    faces: [
      [6,4,0],
      [5,1,3],
      [1,2,3],
      [4,6,5],
      [1,5,6],
      [5,8,7],
      [7,4,5],
      [11,10,8],
      [10,11,9],
      [12,2,1],
      [1,13,12],
      [2,12,14],
      [14,3,2],
      [10,1,6],
      [10,9,13],
      [1,10,13],
      [15,0,4],
      [4,7,15],
      [3,14,8],
      [8,5,3],
      [11,8,14],
      [15,6,0],
      [6,15,10],
      [13,9,11],
      [14,12,13],
      [13,11,14],
      [7,8,10],
      [10,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.423,4.576],[3.589,7.937]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.48,0.65],[6.49,8.12,0.65],[9.13,10.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.4,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-14-amsterdam",
  name: "Polygoongracht 14",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000610/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
