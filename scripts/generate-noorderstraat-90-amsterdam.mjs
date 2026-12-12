// Noorderstraat 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180332",
  origin: [121518.36,486000.33],
  groundHeight: 43.644,
  groundSamplePoints: [[1.618,6.827],[3.605,6.383],[1.848,7.852],[-0.139,8.297]],
  groundNapM: 0.654,
  parts: [
  {
    vertices: [
      [-2.65,6.413,-0.55],
      [5.295,4.635,-0.55],
      [2.763,-6.164,-0.55],
      [-0.022,-5.516,-0.55],
      [-0.118,-5.919,-0.55],
      [-5.258,-4.712,-0.55],
      [5.295,4.635,15.033],
      [-2.65,6.413,14.93],
      [-5.258,-4.712,14.445],
      [-0.118,-5.919,14.51],
      [-0.022,-5.516,14.527],
      [2.763,-6.164,14.562],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.296,4.621],[-2.649,6.399]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.11,0.72],[5.19,7.61,0.58],[8.51,10.94,0.58],[11.84,14.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.9,
    sill: true,
    ledge: 4.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderstraat-90-amsterdam",
  name: "Noorderstraat 90",
  description: "De gevel aan de waterzijde is circa 8,14 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track11_Sphere_00171/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
