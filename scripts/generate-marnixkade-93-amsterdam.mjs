// Marnixkade 93 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173529",
  origin: [120275.72,487736.51],
  groundHeight: 43.711,
  groundSamplePoints: [[-3.949,1.576],[-3.368,3.05],[-4.531,0.102],[-4.926,1.961]],
  groundNapM: 0.721,
  parts: [
  {
    vertices: [
      [1.534,-4.034,-0.55],
      [-3.851,-1.877,-0.55],
      [-1.526,4.019,-0.55],
      [3.86,1.864,-0.55],
      [2.676,-1.136,-0.55],
      [-2.685,1.079,-0.55],
      [-2.685,1.079,16.765],
      [-3.851,-1.877,11.399],
      [-1.526,4.019,12.619],
      [2.676,-1.136,16.722],
      [3.86,1.864,12.489],
      [1.534,-4.034,11.462],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.531,4.029],[-3.856,-1.867]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.13,0.72],[4.32,6.4,0.65],[7.41,9.5,0.65],[10.51,12.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.23,
    sill: false,
    ledge: 3.65,
    top: {"center":3.17,"width":5.26,"peak":18.5,"eave":13.08,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-93-amsterdam",
  name: "Marnixkade 93",
  description: "De gevel aan de waterzijde is circa 6,34 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00045/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
