// Warmondstraat 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140119",
  origin: [118376.83,485508.22],
  groundHeight: 43.627,
  groundSamplePoints: [[-6.48,-0.026],[-6.485,1.499],[-6.474,-1.551],[-7.53,-0.03]],
  groundNapM: 0.637,
  parts: [
  {
    vertices: [
      [-5.135,3.018,-0.55],
      [5.115,3.055,-0.55],
      [5.136,-3.044,-0.55],
      [-5.114,-3.081,-0.55],
      [1.433,3.042,-0.55],
      [1.505,-3.057,-0.55],
      [-2.046,-3.07,-0.55],
      [-2.111,3.029,-0.55],
      [-2.111,3.029,18.901],
      [-5.135,3.018,13.901],
      [1.433,3.042,13.411],
      [1.433,3.042,13.14],
      [5.136,-3.044,13.126],
      [5.115,3.055,13.128],
      [-5.114,-3.081,13.876],
      [1.505,-3.057,13.137],
      [-2.046,-3.07,18.949],
      [1.505,-3.057,13.449],
    ],
    faces: [
      [7,3,0],
      [5,4,1],
      [1,2,5],
      [3,7,6],
      [6,4,5],
      [4,6,7],
      [0,9,7],
      [8,7,9],
      [7,8,11],
      [11,4,7],
      [10,11,8],
      [1,13,12],
      [12,2,1],
      [14,0,3],
      [0,14,9],
      [12,5,2],
      [5,12,15],
      [15,6,5],
      [15,17,16],
      [6,15,16],
      [4,11,13],
      [13,1,4],
      [11,10,15],
      [17,15,10],
      [14,3,6],
      [6,16,14],
      [12,13,15],
      [11,15,13],
      [8,16,17],
      [17,10,8],
      [9,16,8],
      [16,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.14,3.028],[-5.119,-3.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.58,3.54,0.72],[4.6,7.06,0.65],[7.87,10.32,0.65],[11.33,13.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-73-amsterdam",
  name: "Warmondstraat 73",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
