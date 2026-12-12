// Admiralengracht 218 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145093",
  origin: [118860.49,487363.98],
  groundHeight: 43.523,
  groundSamplePoints: [[-6.668,-1.2],[-6.391,-2.741],[-6.945,0.34],[-7.701,-1.386]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [5.894,-2.129,-0.55],
      [-4.785,-4.048,-0.55],
      [-5.893,2.112,-0.55],
      [4.786,4.032,-0.55],
      [1.798,3.495,-0.55],
      [2.555,-2.729,-0.55],
      [0.227,-3.148,-0.55],
      [-2.07,-3.56,-0.55],
      [-3.193,2.598,-0.55],
      [-0.899,3.01,-0.55],
      [4.786,4.032,12.307],
      [1.798,3.495,12.329],
      [5.894,-2.129,12.287],
      [-0.899,3.01,14.729],
      [-3.193,2.598,17.358],
      [1.798,3.495,14.607],
      [0.227,-3.148,14.727],
      [2.555,-2.729,12.312],
      [2.555,-2.729,14.622],
      [-5.893,2.112,14.213],
      [-4.785,-4.048,14.195],
      [-2.07,-3.56,17.359],
    ],
    faces: [
      [4,3,0],
      [9,6,7],
      [8,1,2],
      [7,8,9],
      [5,4,0],
      [9,5,6],
      [1,8,7],
      [5,9,4],
      [4,11,10],
      [10,3,4],
      [3,10,12],
      [12,0,3],
      [8,14,13],
      [13,9,8],
      [9,13,11],
      [11,4,9],
      [15,11,13],
      [17,6,5],
      [17,18,16],
      [6,17,16],
      [11,15,18],
      [18,17,11],
      [12,5,0],
      [5,12,17],
      [2,19,8],
      [14,8,19],
      [20,2,1],
      [2,20,19],
      [20,1,7],
      [7,21,20],
      [16,7,6],
      [7,16,21],
      [13,16,18],
      [18,15,13],
      [10,11,12],
      [17,12,11],
      [19,21,14],
      [21,19,20],
      [13,14,16],
      [21,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.893,2.119],[-4.785,-4.042]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.76,0.65],[6.77,8.55,0.65],[9.56,11.34,0.65],[12.35,14.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.77,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-218-amsterdam",
  name: "Admiralengracht 218",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
