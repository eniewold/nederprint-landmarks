// Pand bij Sloterparkbadsingel (246312) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246312",
  origin: [116305.93,487182.74],
  groundHeight: 43.305,
  groundSamplePoints: [[2.866,3.845],[0.905,5.314],[4.828,2.376],[3.496,4.685]],
  groundNapM: 0.315,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.979,-0.173,-0.55],
      [1.852,-5.723,-0.55],
      [-5.995,0.2,-0.55],
      [-1.867,5.704,-0.55],
      [-2.038,-2.788,-0.55],
      [2.122,2.716,-0.55],
      [-1.867,5.704,2.858],
      [-5.995,0.2,2.837],
      [-2.038,-2.788,4.504],
      [1.852,-5.723,2.782],
      [5.979,-0.173,2.829],
      [2.122,2.716,4.533],
    ],
    faces: [
      [0,1,4],
      [4,2,3],
      [5,0,4],
      [4,3,5],
      [7,3,2],
      [3,7,6],
      [7,2,4],
      [4,8,7],
      [0,10,9],
      [9,1,0],
      [9,4,1],
      [4,9,8],
      [5,11,10],
      [10,0,5],
      [3,6,5],
      [11,5,6],
      [9,10,8],
      [11,8,10],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.98,-0.174],[-1.866,5.702]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.866,5.702],[-5.995,0.198]],
    margin: 0.55,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-sloterparkbadsingel-246312-amsterdam",
  name: "Pand bij Sloterparkbadsingel (246312)",
  description: "De gevel aan de waterzijde is circa 9,8 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-02_08-03-09_00380/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
