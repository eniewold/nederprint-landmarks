// Polygoongracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065730",
  origin: [128726.11,485344.64],
  groundHeight: 43.27,
  groundSamplePoints: [[5.687,0.551],[-0.178,5.696]],
  groundNapM: 0.28,
  parts: [
  {
    vertices: [
      [-7.42,-4.582,-0.55],
      [1.146,5.171,-0.55],
      [3.588,7.929,-0.55],
      [7.423,4.569,-0.55],
      [-3.58,-7.953,-0.55],
      [-0.038,-3.921,-0.55],
      [-3.943,-0.622,-0.55],
      [-0.038,-3.921,11.405],
      [-0.038,-3.921,8.489],
      [7.423,4.569,11.412],
      [-3.58,-7.953,8.378],
      [3.588,7.929,11.448],
      [1.146,5.171,11.446],
      [-3.943,-0.622,8.479],
      [-3.943,-0.622,11.442],
      [-7.42,-4.582,8.369],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,6,1],
      [1,3,5],
      [4,6,5],
      [3,9,8],
      [8,5,3],
      [7,8,9],
      [5,8,10],
      [10,4,5],
      [12,2,1],
      [2,12,11],
      [2,11,9],
      [9,3,2],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [7,13,8],
      [13,7,14],
      [15,0,4],
      [4,10,15],
      [15,6,0],
      [6,15,13],
      [11,12,9],
      [7,9,12],
      [14,7,12],
      [10,8,13],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.424,4.573],[3.588,7.932]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.47,0.65],[6.48,8.11,0.65],[9.12,10.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.38,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-10-amsterdam",
  name: "Polygoongracht 10",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000609/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
