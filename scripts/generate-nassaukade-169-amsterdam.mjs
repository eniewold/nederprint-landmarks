// Nassaukade 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012236016",
  origin: [120073.62,487077.41],
  groundHeight: 43.523,
  groundSamplePoints: [[9.747,2.683],[10.163,1.094],[9.33,4.272],[10.763,2.95]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [9.275,-0.839,-0.55],
      [-9.28,-5.687,-0.55],
      [-9.911,-3.267,-0.55],
      [-7.148,-2.546,-0.55],
      [-8.178,1.392,-0.55],
      [7.608,5.518,-0.55],
      [-9.28,-5.687,14.668],
      [9.275,-0.839,14.166],
      [-8.178,1.392,14.535],
      [-7.148,-2.546,14.571],
      [7.608,5.518,14.109],
      [-9.911,-3.267,14.646],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.274,-0.837],[7.608,5.519]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.35,0.72],[4.57,6.87,0.65],[7.74,10.04,0.65],[11.24,13.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.09,
    sill: false,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-169-amsterdam",
  name: "Nassaukade 169",
  description: "De gevel aan de waterzijde is circa 6,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00641/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
