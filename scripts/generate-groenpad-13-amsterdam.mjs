// Groenpad 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119568",
  origin: [115238.42,486012.75],
  groundHeight: 42.324,
  groundSamplePoints: [[1.43,-4.475],[-0.094,-4.963],[2.954,-3.987],[1.75,-5.475]],
  groundNapM: -0.666,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.073,2.231,-0.55],
      [2.025,4.179,-0.55],
      [4.065,-2.207,-0.55],
      [-2.03,-4.158,-0.55],
      [3.055,0.956,-0.55],
      [-3.042,-0.993,-0.55],
      [2.025,4.179,2.831],
      [-4.073,2.231,2.836],
      [-3.042,-0.993,5.122],
      [-2.03,-4.158,2.854],
      [3.055,0.956,5.117],
      [4.065,-2.207,2.85],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [11,3,2],
      [3,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,11],
      [11,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.03,-4.165],[4.066,-2.213]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.53,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-13-amsterdam",
  name: "Groenpad 13",
  description: "De gevel aan de waterzijde is circa 6,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_02047/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
