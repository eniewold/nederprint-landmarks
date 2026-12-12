// Leidsekade 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174462",
  origin: [120400.85,486576.09],
  groundHeight: 43.318,
  groundSamplePoints: [[-7.24,-3.157],[-8.051,-1.744],[-6.429,-4.571],[-8.151,-3.68]],
  groundNapM: 0.328,
  parts: [
  {
    vertices: [
      [7.559,-0.431,-0.55],
      [-4.446,-5.316,-0.55],
      [-7.691,0.338,-0.55],
      [4.593,5.332,-0.55],
      [-7.691,0.338,19.065],
      [3.72,2.998,19.837],
      [3.72,2.998,18.999],
      [3.143,4.319,19.0],
      [3.143,4.319,19.996],
      [-4.446,-5.316,19.057],
      [7.559,-0.431,18.984],
      [4.593,5.332,18.99],
      [1.364,3.615,19.01],
      [1.364,3.615,19.977],
      [1.65,2.372,19.836],
      [1.65,2.372,19.011],
      [1.217,3.224,19.012],
      [1.217,3.224,19.94],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [7,8,5],
      [5,6,7],
      [9,2,1],
      [2,9,4],
      [3,11,10],
      [10,0,3],
      [2,4,11],
      [11,3,2],
      [10,1,0],
      [1,10,9],
      [12,13,7],
      [8,7,13],
      [5,15,6],
      [15,5,14],
      [17,12,16],
      [12,17,13],
      [14,16,15],
      [16,14,17],
      [9,15,4],
      [16,4,15],
      [15,9,10],
      [12,4,16],
      [6,15,10],
      [4,12,11],
      [6,10,11],
      [7,11,12],
      [7,6,11],
      [8,13,5],
      [14,5,13],
      [17,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.691,0.342],[-4.447,-5.313]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.93,0.72],[5.01,7.61,0.58],[8.51,11.1,0.58],[12.0,14.6,0.58],[15.5,18.1,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 19.02,
    sill: true,
    ledge: 4.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-58-amsterdam",
  name: "Leidsekade 58",
  description: "De gevel aan de waterzijde is circa 6,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track35_Sphere_00015/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
