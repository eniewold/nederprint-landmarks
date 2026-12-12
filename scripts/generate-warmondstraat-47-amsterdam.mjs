// Warmondstraat 47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096757",
  origin: [118376.55,485587.64],
  groundHeight: 43.593,
  groundSamplePoints: [[-6.485,-0.027],[-6.48,-1.552],[-6.49,1.497],[-7.535,-0.031]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [-5.14,2.732,-0.55],
      [-4.929,2.773,-0.55],
      [-4.925,3.018,-0.55],
      [5.12,3.054,-0.55],
      [5.142,-3.045,-0.55],
      [-5.12,-3.081,-0.55],
      [1.026,3.04,-0.55],
      [1.157,-3.059,-0.55],
      [-2.728,-3.073,-0.55],
      [-2.794,3.026,-0.55],
      [1.157,-3.059,12.552],
      [5.142,-3.045,12.429],
      [-2.728,-3.073,16.375],
      [1.157,-3.059,14.738],
      [1.026,3.04,12.542],
      [1.026,3.04,14.746],
      [5.12,3.054,12.416],
      [-2.794,3.026,16.356],
      [-5.12,-3.081,12.353],
      [-4.925,3.018,12.773],
      [-4.929,2.773,12.762],
      [-5.14,2.732,12.406],
    ],
    faces: [
      [7,3,4],
      [1,8,5],
      [5,0,1],
      [1,2,9],
      [3,7,6],
      [8,6,7],
      [8,1,9],
      [8,9,6],
      [11,7,4],
      [7,11,10],
      [10,8,7],
      [10,13,12],
      [8,10,12],
      [14,15,10],
      [13,10,15],
      [3,16,4],
      [11,4,16],
      [6,14,16],
      [16,3,6],
      [9,17,14],
      [14,6,9],
      [15,14,17],
      [18,5,8],
      [8,12,18],
      [20,2,1],
      [2,20,19],
      [0,21,1],
      [20,1,21],
      [18,0,5],
      [0,18,21],
      [2,19,9],
      [17,9,19],
      [10,11,16],
      [16,14,10],
      [12,13,15],
      [15,17,12],
      [17,19,20],
      [20,21,18],
      [20,12,17],
      [12,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.146,3.027],[-5.124,-3.072]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.39,0.65],[7.4,9.48,0.65],[10.49,12.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.21,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-47-amsterdam",
  name: "Warmondstraat 47",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00711/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
