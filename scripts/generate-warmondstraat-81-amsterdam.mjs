// Warmondstraat 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120927",
  origin: [118376.91,485483.82],
  groundHeight: 43.632,
  groundSamplePoints: [[-6.474,-0.025],[-6.479,1.5],[-6.468,-1.55],[-7.524,-0.029]],
  groundNapM: 0.642,
  parts: [
  {
    vertices: [
      [-5.129,3.02,-0.55],
      [5.121,3.056,-0.55],
      [5.142,-3.043,-0.55],
      [-5.108,-3.079,-0.55],
      [0.389,-3.06,-0.55],
      [1.407,3.042,-0.55],
      [-1.987,-3.069,-0.55],
      [-2.029,3.03,-0.55],
      [1.885,-0.888,15.097],
      [1.885,-0.888,13.259],
      [1.407,3.042,13.286],
      [1.407,3.042,15.539],
      [0.837,-1.585,16.144],
      [0.837,-1.585,13.263],
      [5.142,-3.043,13.219],
      [5.121,3.056,13.256],
      [-5.129,3.02,13.898],
      [-5.108,-3.079,13.873],
      [0.389,-3.06,13.258],
      [-1.987,-3.069,18.964],
      [0.389,-3.06,16.601],
      [-2.029,3.03,18.955],
    ],
    faces: [
      [5,1,2],
      [7,6,3],
      [3,0,7],
      [4,5,2],
      [7,4,6],
      [4,7,5],
      [10,11,8],
      [8,9,10],
      [8,13,9],
      [13,8,12],
      [1,15,14],
      [14,2,1],
      [17,0,3],
      [0,17,16],
      [14,4,2],
      [4,14,18],
      [18,6,4],
      [18,20,19],
      [6,18,19],
      [0,16,7],
      [21,7,16],
      [17,3,6],
      [6,19,17],
      [13,12,18],
      [20,18,12],
      [7,21,10],
      [10,5,7],
      [11,10,21],
      [5,10,15],
      [15,1,5],
      [16,19,21],
      [19,16,17],
      [12,8,11],
      [19,20,12],
      [11,21,12],
      [19,12,21],
      [18,14,9],
      [9,13,18],
      [15,10,9],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.134,3.029],[-5.113,-3.07]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.73,0.65],[6.74,8.5,0.65],[9.51,11.28,0.65],[12.29,14.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.69,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-81-amsterdam",
  name: "Warmondstraat 81",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00732/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
