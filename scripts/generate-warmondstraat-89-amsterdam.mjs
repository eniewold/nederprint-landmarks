// Warmondstraat 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114079",
  origin: [118377.0,485459.42],
  groundHeight: 43.631,
  groundSamplePoints: [[-6.48,-0.025],[-6.485,1.5],[-6.474,-1.55],[-7.53,-0.029]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [-5.135,3.02,-0.55],
      [5.115,3.055,-0.55],
      [5.135,-3.044,-0.55],
      [-5.115,-3.079,-0.55],
      [1.129,-3.058,-0.55],
      [2.889,3.048,-0.55],
      [-1.971,-3.068,-0.55],
      [-2.0,3.031,-0.55],
      [-5.115,-3.079,13.808],
      [-1.971,-3.068,18.958],
      [5.135,-3.044,13.223],
      [5.115,3.055,13.246],
      [-5.135,3.02,13.781],
      [2.889,3.048,13.246],
      [2.889,3.048,14.052],
      [-2.0,3.031,18.919],
      [1.129,-3.058,13.222],
      [1.129,-3.058,15.872],
      [1.477,-2.212,15.515],
      [1.477,-2.212,13.225],
      [-0.126,-1.782,13.227],
      [-0.126,-1.782,17.107],
    ],
    faces: [
      [3,7,6],
      [7,3,0],
      [4,5,2],
      [5,1,2],
      [6,7,4],
      [5,4,7],
      [8,3,6],
      [6,9,8],
      [1,11,10],
      [10,2,1],
      [12,0,3],
      [3,8,12],
      [13,11,5],
      [1,5,11],
      [7,15,13],
      [13,5,7],
      [14,13,15],
      [0,12,7],
      [15,7,12],
      [16,6,4],
      [16,17,9],
      [6,16,9],
      [20,21,18],
      [18,19,20],
      [19,18,16],
      [17,16,18],
      [13,14,20],
      [21,20,14],
      [16,4,2],
      [2,10,16],
      [15,12,8],
      [8,9,15],
      [17,18,21],
      [14,15,21],
      [9,17,21],
      [9,21,15],
      [13,20,19],
      [10,11,13],
      [19,16,10],
      [10,13,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.14,3.029],[-5.119,-3.07]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.69,0.65],[6.7,8.45,0.65],[9.46,11.21,0.65],[12.22,13.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.61,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-89-amsterdam",
  name: "Warmondstraat 89",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00737/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
