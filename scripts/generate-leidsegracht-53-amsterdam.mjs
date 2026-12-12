// Leidsegracht 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174586",
  origin: [120704.5,486602.97],
  groundHeight: 43.828,
  groundSamplePoints: [[-3.527,6.47],[-4.368,5.982],[-2.686,6.958],[-4.054,7.378]],
  groundNapM: 0.838,
  parts: [
  {
    vertices: [
      [1.912,-3.596,-0.55],
      [3.847,-6.962,-0.55],
      [2.44,-7.81,-0.55],
      [-4.53,4.312,-0.55],
      [-3.183,5.079,-0.55],
      [-1.167,6.263,-0.55],
      [3.806,-2.486,-0.55],
      [-2.549,5.452,-0.55],
      [2.421,-3.297,-0.55],
      [-3.183,5.079,11.19],
      [-4.53,4.312,7.575],
      [-2.549,5.452,12.908],
      [2.44,-7.81,7.762],
      [3.847,-6.962,11.595],
      [1.912,-3.596,11.542],
      [2.421,-3.297,12.919],
      [3.806,-2.486,9.021],
      [-1.167,6.263,9.018],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [6,7,5],
      [7,6,8],
      [3,0,2],
      [7,8,4],
      [8,0,4],
      [3,10,4],
      [9,4,10],
      [4,9,7],
      [11,7,9],
      [10,3,2],
      [2,12,10],
      [0,14,1],
      [13,1,14],
      [12,2,1],
      [1,13,12],
      [16,8,6],
      [8,16,15],
      [5,17,6],
      [16,6,17],
      [14,0,8],
      [8,15,14],
      [7,11,17],
      [17,5,7],
      [9,15,11],
      [14,10,12],
      [12,13,14],
      [15,9,14],
      [10,14,9],
      [15,16,11],
      [17,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.168,6.278],[-4.531,4.326]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.28,0.58],[7.18,8.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.6,
    sill: true,
    ledge: 3.94,
    top: {"center":1.94,"width":2.81,"peak":14.83,"eave":9.45,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-53-amsterdam",
  name: "Leidsegracht 53",
  description: "De gevel aan de waterzijde is circa 3,89 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00084/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
