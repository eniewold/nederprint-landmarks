// Amstel 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182140",
  origin: [122106.78,486069.9],
  groundHeight: 43.729,
  groundSamplePoints: [[-4.545,-1.392],[-4.167,-2.615],[-4.923,-0.17],[-5.548,-1.703]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [3.996,-1.519,-0.55],
      [-2.502,-3.434,-0.55],
      [-4.015,1.455,-0.55],
      [2.435,3.485,-0.55],
      [2.965,1.787,-0.55],
      [3.56,-0.12,-0.55],
      [-2.928,-2.059,-0.55],
      [-3.512,-0.172,-0.55],
      [-3.512,-0.172,16.364],
      [-2.928,-2.059,16.375],
      [-4.015,1.455,13.27],
      [2.965,1.787,16.316],
      [2.435,3.485,13.08],
      [-2.502,-3.434,13.98],
      [3.996,-1.519,13.889],
      [3.56,-0.12,16.326],
    ],
    faces: [
      [7,3,4],
      [1,5,0],
      [5,1,6],
      [3,7,2],
      [6,4,5],
      [4,6,7],
      [8,7,6],
      [6,9,8],
      [10,2,7],
      [7,8,10],
      [3,12,4],
      [11,4,12],
      [13,6,1],
      [6,13,9],
      [2,10,12],
      [12,3,2],
      [14,1,0],
      [1,14,13],
      [4,11,5],
      [15,5,11],
      [5,15,14],
      [14,0,5],
      [8,11,12],
      [12,10,8],
      [8,9,11],
      [15,11,9],
      [13,15,9],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.011,1.451],[-2.499,-3.438]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.09,0.72],[5.17,7.56,0.58],[8.46,10.86,0.58],[11.76,14.16,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.8,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-147-amsterdam",
  name: "Amstel 147",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_1255_Track03_Sphere_00003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
