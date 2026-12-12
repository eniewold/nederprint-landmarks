// Admiralengracht 176 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120361",
  origin: [118902.19,487132.46],
  groundHeight: 43.975,
  groundSamplePoints: [[-6.879,-1.119],[-6.615,-2.611],[-7.144,0.373],[-7.913,-1.303]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [6.722,-1.583,-0.55],
      [6.731,-1.635,-0.55],
      [6.757,-1.784,-0.55],
      [-5.02,-3.874,-0.55],
      [-6.079,2.092,-0.55],
      [4.24,3.925,-0.55],
      [4.796,0.792,-0.55],
      [6.254,1.052,-0.55],
      [6.731,-1.635,12.872],
      [6.722,-1.583,12.871],
      [-6.079,2.092,12.989],
      [-5.02,-3.874,13.093],
      [4.24,3.925,12.798],
      [4.796,0.792,12.852],
      [6.757,-1.784,12.875],
      [6.254,1.052,12.825],
    ],
    faces: [
      [6,2,3],
      [6,4,5],
      [6,7,0],
      [2,6,1],
      [4,6,3],
      [1,6,0],
      [0,9,1],
      [8,1,9],
      [10,4,3],
      [3,11,10],
      [4,10,12],
      [12,5,4],
      [5,12,6],
      [13,6,12],
      [14,3,2],
      [3,14,11],
      [6,13,15],
      [15,7,6],
      [7,15,0],
      [9,0,15],
      [1,8,2],
      [14,2,8],
      [10,11,13],
      [13,12,10],
      [9,15,13],
      [11,14,13],
      [9,13,8],
      [8,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.079,2.1],[-5.021,-3.867]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.27,0.65],[7.28,9.3,0.65],[10.31,12.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.96,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-176-amsterdam",
  name: "Admiralengracht 176",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
