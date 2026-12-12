// Nassaukade 57 · pand 165326 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165326",
  origin: [120389.63,488248.12],
  groundHeight: 43.665,
  groundSamplePoints: [[7.157,1.3],[7.348,2.873],[6.965,-0.273],[8.199,1.173]],
  groundNapM: 0.675,
  parts: [
  {
    vertices: [
      [5.749,0.603,-0.55],
      [5.433,-1.682,-0.55],
      [-5.077,-4.497,-0.55],
      [-6.598,1.181,-0.55],
      [6.199,4.61,-0.55],
      [5.973,2.447,-0.55],
      [-4.395,1.772,-0.55],
      [-1.731,2.486,-0.55],
      [5.973,2.447,16.824],
      [6.199,4.61,16.839],
      [-1.731,2.486,16.907],
      [5.433,-1.682,16.798],
      [5.749,0.603,16.812],
      [-4.395,1.772,16.93],
      [-6.598,1.181,16.949],
      [-4.395,1.772,19.188],
      [-3.173,-1.907,16.888],
      [-3.173,-1.907,19.173],
      [-5.077,-4.497,16.888],
      [-0.394,-1.166,19.064],
      [-0.394,-1.166,16.864],
      [-1.731,2.486,19.083],
    ],
    faces: [
      [0,7,5],
      [7,4,5],
      [7,2,6],
      [6,2,3],
      [1,7,0],
      [2,7,1],
      [4,9,8],
      [8,5,4],
      [7,10,9],
      [9,4,7],
      [0,12,11],
      [11,1,0],
      [5,8,12],
      [12,0,5],
      [3,14,13],
      [13,6,3],
      [17,13,16],
      [13,17,15],
      [18,3,2],
      [3,18,14],
      [10,21,19],
      [19,20,10],
      [11,2,1],
      [2,11,18],
      [13,15,21],
      [7,6,10],
      [13,21,10],
      [13,10,6],
      [19,16,20],
      [16,19,17],
      [9,10,8],
      [12,8,10],
      [18,11,20],
      [13,14,16],
      [20,12,10],
      [18,16,14],
      [12,20,11],
      [20,16,18],
      [21,15,17],
      [17,19,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.433,-1.683],[6.2,4.609]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.56,0.65],[7.57,9.75,0.65],[10.76,12.94,0.65],[13.95,16.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.77,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-57-12165326-amsterdam",
  name: "Nassaukade 57 · pand 165326",
  description: "De gevel aan de waterzijde is circa 6,34 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01324/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
