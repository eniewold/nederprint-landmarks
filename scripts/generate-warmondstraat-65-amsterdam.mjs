// Warmondstraat 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101484",
  origin: [118376.74,485532.62],
  groundHeight: 43.597,
  groundSamplePoints: [[-6.477,-0.027],[-6.482,1.498],[-6.471,-1.552],[-7.527,-0.031]],
  groundNapM: 0.607,
  parts: [
  {
    vertices: [
      [5.143,-3.046,-0.55],
      [-5.112,-3.082,-0.55],
      [-5.133,3.019,-0.55],
      [5.122,3.055,-0.55],
      [1.692,3.043,-0.55],
      [0.753,-3.061,-0.55],
      [-2.182,3.029,-0.55],
      [-2.085,-3.071,-0.55],
      [-2.085,-3.071,19.014],
      [0.753,-3.061,13.181],
      [0.753,-3.061,14.793],
      [-5.112,-3.082,13.985],
      [5.143,-3.046,13.122],
      [5.122,3.055,13.135],
      [-5.133,3.019,13.964],
      [1.692,3.043,13.106],
      [1.692,3.043,13.181],
      [-2.182,3.029,18.868],
      [1.65,2.773,13.181],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [6,1,2],
      [4,5,6],
      [1,6,7],
      [7,6,5],
      [9,7,5],
      [9,10,8],
      [7,9,8],
      [11,1,7],
      [7,8,11],
      [3,13,12],
      [12,0,3],
      [14,2,1],
      [1,11,14],
      [15,16,13],
      [3,4,15],
      [15,13,3],
      [2,14,6],
      [17,6,14],
      [12,5,0],
      [5,12,9],
      [9,18,10],
      [16,15,18],
      [6,17,15],
      [15,4,6],
      [17,14,11],
      [11,8,17],
      [12,13,18],
      [18,9,12],
      [16,18,13],
      [8,10,17],
      [15,17,18],
      [18,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.138,3.028],[-5.116,-3.072]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.77,0.65],[6.78,8.57,0.65],[9.58,11.36,0.65],[12.37,14.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.8,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-65-amsterdam",
  name: "Warmondstraat 65",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00722/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
