// Nassaukade 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156565",
  origin: [120249.12,487879.37],
  groundHeight: 43.593,
  groundSamplePoints: [[7.683,-3.074],[8.288,-1.507],[7.078,-4.641],[8.662,-3.452]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [5.218,-5.732,-0.55],
      [-7.676,-0.542,-0.55],
      [-5.168,5.691,-0.55],
      [7.639,0.536,-0.55],
      [6.381,1.043,-0.55],
      [5.836,-4.131,-0.55],
      [7.639,0.536,14.74],
      [6.381,1.043,16.949],
      [-5.168,5.691,17.26],
      [5.836,-4.131,14.823],
      [-7.676,-0.542,17.289],
      [5.218,-5.732,16.942],
      [5.233,-3.457,16.954],
      [5.233,-3.457,16.129],
      [5.541,-1.186,16.958],
      [5.836,-4.131,16.935],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [1,2,4],
      [4,5,1],
      [4,7,6],
      [6,3,4],
      [2,8,7],
      [7,4,2],
      [3,6,5],
      [9,5,6],
      [8,2,1],
      [1,10,8],
      [11,1,0],
      [1,11,10],
      [13,14,12],
      [13,12,15],
      [15,9,13],
      [9,15,11],
      [0,5,9],
      [9,11,0],
      [7,14,6],
      [9,6,13],
      [14,13,6],
      [8,10,14],
      [14,7,8],
      [11,15,12],
      [12,14,10],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.213,-5.722],[7.634,0.547]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.41,0.58],[7.31,9.26,0.58],[10.16,12.11,0.58],[13.01,14.96,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.6,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-67-amsterdam",
  name: "Nassaukade 67",
  description: "De gevel aan de waterzijde is circa 6,72 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00345/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
