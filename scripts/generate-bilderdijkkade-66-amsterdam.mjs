// Bilderdijkkade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158550",
  origin: [119786.56,486688.38],
  groundHeight: 44.506,
  groundSamplePoints: [[7.422,3.177],[7.798,2.27],[7.045,4.085],[8.392,3.579]],
  groundNapM: 1.516,
  parts: [
  {
    vertices: [
      [5.424,4.487,-0.55],
      [6.928,0.856,-0.55],
      [-6.558,-4.735,-0.55],
      [-7.297,-2.952,-0.55],
      [-4.988,-1.993,-0.55],
      [-5.754,-0.146,-0.55],
      [-5.425,-2.176,-0.55],
      [-4.392,-3.838,-0.55],
      [5.424,4.487,15.1],
      [-5.754,-0.146,14.812],
      [-4.988,-1.993,14.84],
      [-6.558,-4.735,12.759],
      [-4.392,-3.838,12.872],
      [6.928,0.856,15.156],
      [-5.425,-2.176,12.797],
      [-7.297,-2.952,12.699],
      [-5.394,-2.485,14.831],
      [-5.394,-2.485,12.802],
      [-4.766,-2.276,12.835],
      [-4.766,-2.276,14.847],
      [-4.392,-3.838,14.864],
      [-5.425,-2.176,14.829],
    ],
    faces: [
      [4,5,0],
      [4,1,7],
      [6,2,3],
      [1,4,0],
      [2,6,7],
      [6,4,7],
      [5,9,0],
      [8,0,9],
      [9,5,4],
      [4,10,9],
      [11,2,7],
      [7,12,11],
      [0,8,1],
      [13,1,8],
      [3,15,6],
      [14,6,15],
      [16,17,18],
      [18,19,16],
      [15,3,2],
      [2,11,15],
      [12,7,1],
      [12,13,20],
      [13,12,1],
      [14,21,10],
      [4,6,14],
      [14,10,4],
      [21,14,17],
      [17,16,21],
      [19,18,12],
      [12,20,19],
      [21,16,10],
      [8,9,19],
      [20,13,19],
      [19,10,16],
      [8,19,13],
      [10,19,9],
      [15,11,17],
      [17,14,15],
      [12,18,17],
      [12,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.927,0.845],[5.422,4.476]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.43,0.72],[4.95,7.42,0.58],[8.32,10.78,0.58],[11.68,14.15,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.07,
    sill: true,
    ledge: 4.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-66-amsterdam",
  name: "Bilderdijkkade 66",
  description: "De gevel aan de waterzijde is circa 3,93 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241129_0829_Track35_Sphere_00048/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
