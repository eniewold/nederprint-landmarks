// Cromme Camp 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140906",
  origin: [115053.71,485953.41],
  groundHeight: 42.207,
  groundSamplePoints: [[1.429,-4.483],[-0.09,-4.971],[2.947,-3.996],[1.75,-5.483]],
  groundNapM: -0.783,
  parts: [
  {
    vertices: [
      [-4.055,2.215,-0.55],
      [2.036,4.172,-0.55],
      [4.053,-2.216,-0.55],
      [-2.02,-4.166,-0.55],
      [-3.034,-0.99,-0.55],
      [3.049,0.962,-0.55],
      [-4.055,2.215,2.932],
      [-3.034,-0.99,5.193],
      [2.036,4.172,2.923],
      [3.049,0.962,5.186],
      [-2.02,-4.166,2.921],
      [4.053,-2.216,2.914],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.021,-4.173],[4.053,-2.223]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-14-amsterdam",
  name: "Cromme Camp 14",
  description: "De gevel aan de waterzijde is circa 6,38 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00976/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
