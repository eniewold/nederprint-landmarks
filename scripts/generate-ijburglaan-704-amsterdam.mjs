// IJburglaan 704 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066122",
  origin: [128079.06,485485.17],
  groundHeight: 46.294,
  groundSamplePoints: [[-4.03,-4.593],[-5.083,-3.667],[-2.977,-5.518],[-4.723,-5.381]],
  groundNapM: 3.304,
  parts: [
  {
    vertices: [
      [1.037,5.417,-0.55],
      [5.249,1.716,-0.55],
      [-1.032,-5.432,-0.55],
      [-5.244,-1.732,-0.55],
      [-3.231,0.56,-0.55],
      [1.025,-3.09,-0.55],
      [1.037,5.417,12.506],
      [-3.231,0.56,9.446],
      [-3.231,0.56,12.356],
      [1.025,-3.09,9.601],
      [1.025,-3.09,12.365],
      [-5.244,-1.732,9.619],
      [5.249,1.716,12.513],
      [-1.032,-5.432,9.778],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.245,-1.728],[-1.033,-5.429]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.06,0.65],[7.07,8.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.6,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-704-amsterdam",
  name: "IJburglaan 704",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
