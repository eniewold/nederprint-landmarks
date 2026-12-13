// Boomstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176941",
  origin: [120860.78,488074.66],
  groundHeight: 43.916,
  groundSamplePoints: [[1.929,-6.107],[0.856,-6.44],[3.002,-5.775],[2.24,-7.11]],
  groundNapM: 0.926,
  parts: [
  {
    vertices: [
      [-0.618,-5.471,-0.55],
      [-3.741,5.271,-0.55],
      [-1.713,5.861,-0.55],
      [1.182,4.435,-0.55],
      [3.675,-4.14,-0.55],
      [1.32,-4.87,-0.55],
      [-3.13,3.172,-0.55],
      [-1.115,3.8,-0.55],
      [-1.713,5.861,9.301],
      [-3.741,5.271,9.34],
      [-0.618,-5.471,9.724],
      [1.32,-4.87,13.369],
      [-3.13,3.172,9.742],
      [-3.13,3.172,9.395],
      [-1.115,3.8,9.355],
      [-1.215,3.768,13.347],
      [-1.215,3.768,9.357],
      [3.675,-4.14,9.132],
      [1.182,4.435,9.071],
      [-1.115,3.8,13.167],
    ],
    faces: [
      [5,0,6],
      [7,1,2],
      [7,3,4],
      [7,5,6],
      [1,7,6],
      [5,7,4],
      [1,9,8],
      [8,2,1],
      [10,0,5],
      [5,11,10],
      [13,6,0],
      [13,10,12],
      [10,13,0],
      [2,8,7],
      [14,7,8],
      [9,1,6],
      [6,13,9],
      [13,12,16],
      [15,16,12],
      [17,5,4],
      [5,17,11],
      [3,18,4],
      [17,4,18],
      [14,19,18],
      [3,7,18],
      [14,18,7],
      [16,15,19],
      [19,14,16],
      [11,15,12],
      [12,10,11],
      [17,18,19],
      [15,11,19],
      [17,19,11],
      [9,13,16],
      [14,8,16],
      [9,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.617,-5.483],[3.676,-4.153]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.51,6.73,0.65],[7.74,9.96,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.6,
    sill: false,
    ledge: 3.84,
    top: {"center":2.25,"width":3.41,"peak":13.03,"eave":10.45,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-6-amsterdam",
  name: "Boomstraat 6 (Amsterdam)",
  description: "Boomstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00473/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
