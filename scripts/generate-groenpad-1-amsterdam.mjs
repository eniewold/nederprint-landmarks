// Groenpad 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012074538",
  origin: [115275.02,486024.46],
  groundHeight: 42.291,
  groundSamplePoints: [[1.437,-4.464],[-0.105,-4.957],[2.979,-3.97],[1.757,-5.464]],
  groundNapM: -0.699,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.109,-2.184,-0.55],
      [-2.06,-4.158,-0.55],
      [-4.094,2.208,-0.55],
      [2.06,4.174,-0.55],
      [3.084,0.995,-0.55],
      [-3.086,-0.945,-0.55],
      [-3.086,-0.945,5.133],
      [-2.06,-4.158,2.855],
      [-4.094,2.208,2.934],
      [3.084,0.995,5.132],
      [2.06,4.174,2.914],
      [4.109,-2.184,2.876],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.059,-4.165],[4.11,-2.191]],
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
  slug: "groenpad-1-amsterdam",
  name: "Groenpad 1",
  description: "De gevel aan de waterzijde is circa 6,48 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
