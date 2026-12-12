// Stettineiland 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247655",
  origin: [120360.08,489626.0],
  groundHeight: 42.788,
  groundSamplePoints: [[-0.687,-4.319],[-1.492,-4.993]],
  groundNapM: -0.202,
  parts: [
  {
    vertices: [
      [5.188,-3.155,-0.55],
      [2.196,-5.656,-0.55],
      [-5.197,3.17,-0.55],
      [-2.197,5.662,-0.55],
      [-0.823,4.023,-0.55],
      [-3.576,1.235,-0.55],
      [2.57,-0.029,-0.55],
      [-0.422,-2.531,-0.55],
      [-2.197,5.662,7.914],
      [-5.197,3.17,7.904],
      [-3.576,1.235,10.343],
      [-3.576,1.235,7.865],
      [-0.422,-2.531,14.69],
      [2.196,-5.656,11.006],
      [5.188,-3.155,11.012],
      [-0.823,4.023,10.018],
      [-0.823,4.023,7.881],
      [-2.46,2.056,7.867],
      [-2.46,2.056,10.421],
      [2.57,-0.029,14.695],
    ],
    faces: [
      [6,0,1],
      [6,7,5],
      [4,2,3],
      [5,4,6],
      [7,6,1],
      [2,4,5],
      [2,9,3],
      [8,3,9],
      [11,5,7],
      [11,12,10],
      [12,11,7],
      [11,2,5],
      [2,11,9],
      [13,7,1],
      [7,13,12],
      [13,1,0],
      [0,14,13],
      [15,16,17],
      [17,18,15],
      [11,10,17],
      [18,17,10],
      [16,15,19],
      [6,4,16],
      [16,19,6],
      [6,19,14],
      [14,0,6],
      [3,8,16],
      [16,4,3],
      [10,12,18],
      [19,15,18],
      [19,18,12],
      [12,13,19],
      [14,19,13],
      [11,17,9],
      [8,9,17],
      [16,8,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.196,-5.659],[5.188,-3.157]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.51,0.65],[6.52,8.16,0.65],[9.17,10.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.44,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-16-amsterdam",
  name: "Stettineiland 16",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00111/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
