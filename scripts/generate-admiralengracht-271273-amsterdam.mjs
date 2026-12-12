// Admiralengracht 271–273 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084800",
  origin: [118804.41,487276.88],
  groundHeight: 43.492,
  groundSamplePoints: [[6.484,1.228],[5.867,4.653],[7.101,-2.197],[7.517,1.414]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [-6.412,5.967,-0.55],
      [3.922,7.831,-0.55],
      [6.39,-5.869,-0.55],
      [6.284,-5.887,-0.55],
      [6.308,-6.022,-0.55],
      [-3.921,-7.84,-0.55],
      [1.29,-6.914,-0.55],
      [3.861,-6.457,-0.55],
      [3.922,7.831,12.397],
      [-6.412,5.967,12.64],
      [6.284,-5.887,12.747],
      [6.39,-5.869,12.744],
      [3.861,-6.457,12.808],
      [6.308,-6.022,12.75],
      [1.29,-6.914,15.206],
      [1.29,-6.914,12.868],
      [3.861,-6.457,15.216],
      [3.437,-4.361,12.756],
      [3.437,-4.361,15.226],
      [0.846,-5.436,12.834],
      [0.846,-5.436,15.212],
      [-3.921,-7.84,12.991],
    ],
    faces: [
      [6,5,0],
      [3,1,2],
      [3,4,7],
      [1,6,0],
      [7,1,3],
      [6,1,7],
      [0,9,8],
      [8,1,0],
      [11,3,2],
      [3,11,10],
      [1,8,2],
      [11,2,8],
      [13,7,4],
      [7,13,12],
      [12,6,7],
      [15,16,14],
      [6,12,15],
      [16,15,12],
      [17,18,12],
      [16,12,18],
      [19,20,18],
      [18,17,19],
      [3,10,4],
      [13,4,10],
      [9,0,5],
      [5,21,9],
      [20,19,15],
      [15,14,20],
      [15,5,6],
      [5,15,21],
      [16,18,20],
      [20,14,16],
      [8,9,17],
      [10,11,17],
      [12,13,10],
      [21,15,19],
      [12,10,17],
      [21,19,9],
      [8,17,11],
      [19,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.389,-5.861],[3.921,7.838]],
    margin: 0.24,
    bays: 10,
    entrance: 0,
    storeys: [[0.25,2.64,0.72],[3.89,5.77,0.65],[6.73,8.61,0.65],[9.62,11.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-271273-amsterdam",
  name: "Admiralengracht 271–273",
  description: "De gevel aan de waterzijde is circa 13,92 m breed met een uitstekende daklijst. Het model heeft 10 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00371/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
