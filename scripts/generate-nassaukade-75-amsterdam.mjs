// Nassaukade 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152460",
  origin: [120213.01,487786.14],
  groundHeight: 43.473,
  groundSamplePoints: [[7.535,-2.965],[8.085,-1.57],[6.985,-4.361],[8.512,-3.35]],
  groundNapM: 0.483,
  parts: [
  {
    vertices: [
      [5.184,-5.272,-0.55],
      [-7.376,-0.322,-0.55],
      [-5.175,5.26,-0.55],
      [7.384,0.31,-0.55],
      [6.041,0.839,-0.55],
      [5.718,-3.915,-0.55],
      [7.384,0.31,14.578],
      [6.041,0.839,16.394],
      [-7.376,-0.322,17.317],
      [5.184,-5.272,17.108],
      [-5.175,5.26,16.581],
      [5.718,-3.915,16.929],
      [5.718,-3.915,14.827],
      [4.471,-2.583,16.859],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [1,2,4],
      [4,5,1],
      [4,7,6],
      [6,3,4],
      [9,1,0],
      [1,9,8],
      [10,2,1],
      [1,8,10],
      [12,13,11],
      [12,11,9],
      [0,5,12],
      [12,9,0],
      [3,6,5],
      [12,5,6],
      [2,10,7],
      [7,4,2],
      [7,13,6],
      [12,6,13],
      [9,11,13],
      [10,8,13],
      [13,7,10],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.179,-5.262],[7.379,0.321]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.59,0.72],[4.67,6.55,0.58],[7.45,9.34,0.58],[10.24,12.13,0.58],[13.03,14.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.28,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-75-amsterdam",
  name: "Nassaukade 75",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00365/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
