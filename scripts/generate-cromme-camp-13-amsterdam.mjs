// Cromme Camp 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064407",
  origin: [115047.58,485951.44],
  groundHeight: 42.24,
  groundSamplePoints: [[1.442,-4.477],[2.982,-3.983],[-0.098,-4.972],[1.763,-5.477]],
  groundNapM: -0.75,
  parts: [
  {
    vertices: [
      [-4.11,2.196,-0.55],
      [2.075,4.185,-0.55],
      [4.11,-2.196,-0.55],
      [-2.05,-4.175,-0.55],
      [-3.061,-1.048,-0.55],
      [3.087,1.009,-0.55],
      [-4.11,2.196,2.892],
      [-3.061,-1.048,5.175],
      [-2.05,-4.175,2.971],
      [2.075,4.185,2.907],
      [3.087,1.009,5.139],
      [4.11,-2.196,2.883],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.051,-4.181],[4.109,-2.203]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-13-amsterdam",
  name: "Cromme Camp 13",
  description: "De gevel aan de waterzijde is circa 6,47 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00978/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
