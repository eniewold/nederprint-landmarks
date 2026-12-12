// Kinkerstraat 112–114 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166997",
  origin: [119793.03,486674.78],
  groundHeight: 44.813,
  groundSamplePoints: [[6.607,3.204],[6.094,4.432],[7.12,1.977],[7.576,3.609]],
  groundNapM: 1.823,
  parts: [
  {
    vertices: [
      [-6.682,0.454,-0.55],
      [4.336,5.148,-0.55],
      [6.389,0.24,-0.55],
      [5.971,-0.769,-0.55],
      [-4.222,-5.122,-0.55],
      [4.336,5.148,16.093],
      [-6.682,0.454,16.124],
      [-4.222,-5.122,15.974],
      [5.971,-0.769,15.946],
      [6.389,0.24,15.963],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [2,9,8],
      [8,3,2],
      [1,5,9],
      [9,2,1],
      [7,8,6],
      [5,6,8],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.388,0.229],[4.335,5.138]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.48,0.72],[4.56,6.57,0.58],[7.47,9.48,0.58],[10.38,12.4,0.58],[13.3,15.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.95,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "kinkerstraat-112114-amsterdam",
  name: "Kinkerstraat 112–114",
  description: "De gevel aan de waterzijde is circa 5,32 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241129_0829_Track35_Sphere_00050/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
