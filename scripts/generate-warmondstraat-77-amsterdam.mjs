// Warmondstraat 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062204",
  origin: [118376.87,485496.02],
  groundHeight: 43.633,
  groundSamplePoints: [[-6.476,-0.026],[-6.471,-1.551],[-6.482,1.499],[-7.526,-0.029]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [-5.133,3.02,-0.55],
      [5.117,3.056,-0.55],
      [5.138,-3.045,-0.55],
      [-5.112,-3.081,-0.55],
      [-0.353,-3.064,-0.55],
      [1.703,3.044,-0.55],
      [-2.008,-3.07,-0.55],
      [-2.051,3.03,-0.55],
      [1.703,3.044,13.004],
      [-2.051,3.03,18.92],
      [5.117,3.056,13.133],
      [1.703,3.044,13.128],
      [5.138,-3.045,13.121],
      [-5.133,3.02,13.867],
      [-5.112,-3.081,13.899],
      [-0.353,-3.064,13.114],
      [-2.008,-3.07,18.988],
      [-0.353,-3.064,16.38],
      [1.703,2.397,13.018],
      [1.703,2.397,13.127],
      [1.637,2.221,13.126],
    ],
    faces: [
      [7,6,3],
      [3,0,7],
      [2,5,1],
      [5,2,4],
      [6,7,4],
      [5,4,7],
      [7,9,8],
      [8,5,7],
      [8,11,10],
      [1,5,8],
      [8,10,1],
      [1,10,12],
      [12,2,1],
      [13,0,3],
      [3,14,13],
      [15,4,2],
      [2,12,15],
      [15,6,4],
      [15,17,16],
      [6,15,16],
      [11,8,18],
      [18,19,11],
      [15,20,17],
      [19,18,20],
      [0,13,7],
      [9,7,13],
      [14,3,6],
      [6,16,14],
      [9,16,17],
      [18,8,20],
      [17,20,9],
      [9,20,8],
      [10,11,19],
      [15,12,20],
      [10,19,20],
      [10,20,12],
      [14,16,9],
      [9,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.137,3.029],[-5.116,-3.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.73,0.65],[6.74,8.51,0.65],[9.52,11.28,0.65],[12.29,14.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.7,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-77-amsterdam",
  name: "Warmondstraat 77",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00730/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
