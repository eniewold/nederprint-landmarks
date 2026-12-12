// Admiralengracht 156 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140603",
  origin: [118916.62,487049.59],
  groundHeight: 43.584,
  groundSamplePoints: [[-6.521,-1.163],[-6.242,-2.726],[-6.799,0.4],[-7.554,-1.347]],
  groundNapM: 0.594,
  parts: [
  {
    vertices: [
      [-5.747,2.193,-0.55],
      [4.641,4.043,-0.55],
      [5.753,-2.209,-0.55],
      [-4.634,-4.06,-0.55],
      [-3.288,2.631,-0.55],
      [-1.451,2.958,-0.55],
      [4.641,4.043,12.758],
      [-1.451,2.958,12.818],
      [-0.401,1.618,15.325],
      [-0.401,1.618,12.801],
      [-1.451,2.958,15.375],
      [-3.288,2.631,12.836],
      [-3.288,2.631,15.396],
      [-1.655,0.451,12.81],
      [-1.655,0.451,15.316],
      [5.753,-2.209,12.72],
      [-5.747,2.193,12.861],
      [-4.634,-4.06,12.822],
    ],
    faces: [
      [3,5,2],
      [5,1,2],
      [4,3,0],
      [5,3,4],
      [5,7,6],
      [6,1,5],
      [7,10,8],
      [8,9,7],
      [11,12,10],
      [5,4,7],
      [11,10,7],
      [11,7,4],
      [14,11,13],
      [11,14,12],
      [1,6,15],
      [15,2,1],
      [17,0,3],
      [0,17,16],
      [15,3,2],
      [3,15,17],
      [0,16,11],
      [11,4,0],
      [14,13,9],
      [9,8,14],
      [10,12,14],
      [14,8,10],
      [6,7,9],
      [17,15,13],
      [11,16,13],
      [6,9,15],
      [17,13,16],
      [13,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.748,2.2],[-4.635,-4.052]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.43,2.91,0.72],[3.92,5.9,0.65],[6.91,8.88,0.65],[10.45,12.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.79,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-156-amsterdam",
  name: "Admiralengracht 156",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
