// Scheepsbouwweg 187 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249199",
  origin: [121838.84,491217.75],
  groundHeight: 44.148,
  groundSamplePoints: [[6.737,-1.877],[6.443,-2.938],[7.032,-0.816],[7.749,-2.158]],
  groundNapM: 1.158,
  parts: [
  {
    vertices: [
      [4.847,-3.622,-0.55],
      [-6.009,-0.623,-0.55],
      [-4.825,3.661,-0.55],
      [6.026,0.622,-0.55],
      [-6.009,-0.623,6.959],
      [4.847,-3.622,7.081],
      [6.026,0.622,7.007],
      [-4.825,3.661,6.885],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.847,-3.638],[6.026,0.607]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.98,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-187-amsterdam",
  name: "Scheepsbouwweg 187",
  description: "De gevel aan de waterzijde is circa 4,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
