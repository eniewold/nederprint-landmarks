// Marnixkade 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174984",
  origin: [120396.11,488035.46],
  groundHeight: 43.851,
  groundSamplePoints: [[-6.071,2.389],[-6.594,1.055],[-5.547,3.721],[-7.048,2.772]],
  groundNapM: 0.861,
  parts: [
  {
    vertices: [
      [-3.768,4.562,-0.55],
      [5.857,0.816,-0.55],
      [3.719,-4.584,-0.55],
      [-5.862,-0.769,-0.55],
      [-5.777,-0.553,-0.55],
      [-2.8,4.186,-0.55],
      [4.919,-1.556,-0.55],
      [-5.777,-0.553,13.774],
      [-5.862,-0.769,13.522],
      [-2.8,4.186,14.913],
      [-2.8,4.186,14.375],
      [-3.768,4.562,13.603],
      [5.857,0.816,14.336],
      [3.719,-4.584,13.545],
      [4.919,-1.556,17.09],
      [-2.805,3.154,15.414],
      [-2.182,1.264,17.066],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [8,4,3],
      [4,8,7],
      [0,11,5],
      [10,5,11],
      [9,10,11],
      [5,10,12],
      [12,1,5],
      [8,3,2],
      [2,13,8],
      [6,14,13],
      [13,2,6],
      [1,12,6],
      [14,6,12],
      [11,0,4],
      [4,7,11],
      [9,15,10],
      [12,10,14],
      [16,14,10],
      [15,16,10],
      [13,16,7],
      [7,8,13],
      [16,13,14],
      [15,9,11],
      [15,7,16],
      [7,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.767,4.561],[-5.861,-0.771]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.64,0.72],[4.72,6.99,0.58],[7.89,10.16,0.58],[11.06,13.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.25,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-70-amsterdam",
  name: "Marnixkade 70",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track58_Sphere_00029/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
