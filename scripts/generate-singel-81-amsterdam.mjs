// Singel 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175180",
  origin: [121265.54,487720.07],
  groundHeight: 43.8,
  groundSamplePoints: [[-3.731,3.028],[-3.121,3.935],[-4.602,3.613],[-3.992,4.521]],
  groundNapM: 0.81,
  parts: [
  {
    vertices: [
      [1.182,-3.997,-0.55],
      [-3.83,0.443,-0.55],
      [-1.388,4.075,-0.55],
      [3.974,-0.62,-0.55],
      [-3.83,0.443,12.825],
      [1.182,-3.997,12.815],
      [3.974,-0.62,12.779],
      [-1.388,4.075,12.79],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.39,4.09],[-3.831,0.459]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,4.33,0.72],[5.41,8.17,0.58],[9.07,11.84,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.76,
    sill: true,
    ledge: 5.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-81-amsterdam",
  name: "Singel 81",
  description: "De gevel aan de waterzijde is circa 4,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
