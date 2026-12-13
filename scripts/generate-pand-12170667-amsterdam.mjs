// Pand 12170667 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170667",
  origin: [122649.72,486814.51],
  groundHeight: 44.057,
  groundSamplePoints: [[4.173,7.291],[3.628,7.598],[4.718,6.983],[4.689,8.205]],
  groundNapM: 1.067,
  parts: [
  {
    vertices: [
      [2.417,6.728,-0.55],
      [4.597,5.499,-0.55],
      [-2.429,-6.735,-0.55],
      [-4.598,-5.488,-0.55],
      [-2.599,-2.006,-0.55],
      [-1.194,-4.586,-0.55],
      [2.417,6.728,5.769],
      [-2.599,-2.006,2.725],
      [-2.599,-2.006,5.65],
      [-1.763,-2.654,2.71],
      [-1.763,-2.654,5.66],
      [-4.598,-5.488,2.707],
      [-2.429,-6.735,2.672],
      [-1.194,-4.586,2.684],
      [4.597,5.499,5.798],
      [-1.194,-4.586,5.66],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [12,3,2],
      [3,12,11],
      [5,13,12],
      [12,2,5],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [14,1,6],
      [1,14,13],
      [13,5,1],
      [15,13,14],
      [15,9,13],
      [9,15,10],
      [6,8,10],
      [15,14,10],
      [6,10,14],
      [11,12,13],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.6,5.5],[2.42,6.729]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.59,0.72],[3.78,5.09,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170667-amsterdam",
  name: "Pand 12170667 (Amsterdam)",
  description: "Pand 12170667 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track23_Sphere_00017/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
