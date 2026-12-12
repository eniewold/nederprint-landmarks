// Memeleiland 163–217 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570384",
  origin: [120686.41,489557.33],
  groundHeight: 43.213,
  groundSamplePoints: [[6.119,1.852],[-2.927,-5.569]],
  groundNapM: 0.223,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 8 m².",
  parts: [
  {
    vertices: [
      [0.305,-6.055,-0.55],
      [-6.518,0.999,-0.55],
      [-2.392,4.443,-0.55],
      [1.548,2.642,-0.55],
      [2.769,3.755,-0.55],
      [6.593,-0.814,-0.55],
      [-2.392,4.443,4.079],
      [-6.518,0.999,4.079],
      [1.548,2.642,4.075],
      [2.769,3.755,4.075],
      [0.305,-6.055,4.071],
      [6.593,-0.814,4.07],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [1,7,6],
      [6,2,1],
      [2,6,8],
      [8,3,2],
      [8,9,3],
      [4,3,9],
      [11,0,5],
      [0,11,10],
      [4,9,11],
      [11,5,4],
      [10,1,0],
      [1,10,7],
      [8,6,7],
      [11,9,8],
      [7,10,8],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.322,-6.58],[6.592,-0.816]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.39,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.03,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "memeleiland-163217-amsterdam",
  name: "Memeleiland 163–217",
  description: "De gevel aan de waterzijde is circa 9,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00047/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
