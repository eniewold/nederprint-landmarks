// Bilderdijkkade 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166144",
  origin: [119784.93,486692.25],
  groundHeight: 44.48,
  groundSamplePoints: [[7.514,3.017],[7.906,2.07],[7.121,3.964],[8.483,3.419]],
  groundNapM: 1.49,
  parts: [
  {
    vertices: [
      [5.483,4.405,-0.55],
      [7.054,0.617,-0.55],
      [-4.124,-4.016,-0.55],
      [-4.889,-2.17,-0.55],
      [-7.199,-3.128,-0.55],
      [-8.004,-1.188,-0.55],
      [-4.258,-3.692,-0.55],
      [-5.703,-0.233,-0.55],
      [-7.199,-3.128,12.732],
      [-4.889,-2.17,12.839],
      [-5.703,-0.233,12.802],
      [-8.004,-1.188,12.695],
      [7.054,0.617,15.171],
      [5.483,4.405,15.203],
      [-4.258,-3.692,14.817],
      [-4.258,-3.692,12.869],
      [-4.124,-4.016,14.814],
      [-5.703,-0.233,14.845],
      [-4.134,-3.644,14.82],
      [-4.134,-3.644,12.874],
    ],
    faces: [
      [7,4,5],
      [3,0,1],
      [1,2,6],
      [4,7,3],
      [1,6,3],
      [0,3,7],
      [8,4,3],
      [3,9,8],
      [5,11,7],
      [10,7,11],
      [0,13,12],
      [12,1,0],
      [11,5,4],
      [4,8,11],
      [15,6,2],
      [15,16,14],
      [16,15,2],
      [16,2,1],
      [1,12,16],
      [10,17,13],
      [0,7,10],
      [10,13,0],
      [9,3,6],
      [6,15,9],
      [15,14,19],
      [18,19,14],
      [17,10,19],
      [19,18,17],
      [9,15,19],
      [11,8,10],
      [9,19,10],
      [9,10,8],
      [12,13,18],
      [14,16,18],
      [17,18,13],
      [12,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.052,0.606],[5.481,4.394]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.89,0.72],[4.97,7.45,0.58],[8.35,10.83,0.58],[11.73,14.21,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.13,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-64-amsterdam",
  name: "Bilderdijkkade 64",
  description: "De gevel aan de waterzijde is circa 4,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241129_0829_Track35_Sphere_00047/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
