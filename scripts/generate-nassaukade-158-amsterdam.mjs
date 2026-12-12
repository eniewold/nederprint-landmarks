// Nassaukade 158 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152484",
  origin: [120053.21,487160.36],
  groundHeight: 43.596,
  groundSamplePoints: [[8.736,2.296],[8.35,3.782],[9.122,0.81],[9.752,2.56]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [-8.202,1.008,-0.55],
      [6.657,4.925,-0.55],
      [8.202,-1.019,-0.55],
      [-6.642,-4.921,-0.55],
      [-7.059,1.311,-0.55],
      [-4.52,-4.363,-0.55],
      [-7.059,1.311,14.582],
      [-8.202,1.008,14.385],
      [6.657,4.925,14.795],
      [-7.059,1.311,14.783],
      [-6.642,-4.921,14.356],
      [-4.52,-4.363,14.721],
      [-4.52,-4.363,14.871],
      [8.202,-1.019,14.86],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,2],
      [13,2,8],
      [10,0,3],
      [0,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.201,-1.015],[6.657,4.928]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.76,0.65],[6.77,8.55,0.65],[9.56,11.34,0.65],[12.35,14.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.77,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-158-amsterdam",
  name: "Nassaukade 158",
  description: "De gevel aan de waterzijde is circa 6,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00558/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
