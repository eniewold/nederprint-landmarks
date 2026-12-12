// Geldersekade 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182533",
  origin: [121918.05,487595.11],
  groundHeight: 44.525,
  groundSamplePoints: [[4.946,-2.82],[5.207,-2.012],[4.685,-3.628],[5.945,-3.143]],
  groundNapM: 1.535,
  parts: [
  {
    vertices: [
      [-4.495,0.887,-0.55],
      [-2.566,3.89,-0.55],
      [4.182,-0.785,-0.55],
      [3.139,-4.017,-0.55],
      [-3.522,0.261,-0.55],
      [-3.98,1.689,-0.55],
      [-3.98,1.689,10.544],
      [-4.495,0.887,11.086],
      [-2.566,3.89,12.674],
      [-3.98,1.689,12.632],
      [-3.522,0.261,12.619],
      [-3.522,0.261,11.125],
      [3.139,-4.017,12.633],
      [4.182,-0.785,12.684],
      [-2.966,1.015,10.596],
      [-2.966,1.015,12.634],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [4,1,2],
      [1,4,5],
      [6,5,0],
      [0,7,6],
      [6,1,5],
      [6,9,8],
      [1,6,8],
      [11,4,3],
      [11,12,10],
      [12,11,3],
      [7,0,4],
      [4,11,7],
      [1,8,2],
      [13,2,8],
      [2,13,12],
      [12,3,2],
      [9,6,14],
      [14,15,9],
      [15,14,11],
      [11,10,15],
      [6,7,11],
      [11,14,6],
      [8,9,15],
      [12,13,15],
      [15,10,12],
      [8,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.139,-4.021],[4.183,-0.789]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.38,0.58],[7.28,9.17,0.58],[10.07,11.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.6,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-42-amsterdam",
  name: "Geldersekade 42",
  description: "De gevel aan de waterzijde is circa 3,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00474/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
