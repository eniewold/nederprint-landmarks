// Nieuwe Kerkstraat 129 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170426",
  origin: [122351.65,486422.83],
  groundHeight: 44.394,
  groundSamplePoints: [[2.514,-7.817],[1.099,-8.249],[3.93,-7.384],[2.821,-8.821]],
  groundNapM: 1.404,
  parts: [
  {
    vertices: [
      [-0.711,-7.375,-0.55],
      [-5.022,7.528,-0.55],
      [-2.247,8.328,-0.55],
      [-1.137,4.484,-0.55],
      [1.781,5.327,-0.55],
      [4.951,-5.645,-0.55],
      [-1.137,4.484,12.978],
      [-2.247,8.328,12.984],
      [1.781,5.327,12.98],
      [-5.022,7.528,12.982],
      [-0.711,-7.375,12.958],
      [4.951,-5.645,12.962],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,4],
      [8,4,6],
      [10,1,0],
      [1,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.711,-7.391],[4.95,-5.66]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.4,3.38,0.627],[4.86,6.83,0.58],[7.73,9.69,0.58],[10.59,12.56,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.92,
    sill: true,
    ledge: 4.02,
  },
  {
    line: [[-1.138,4.469],[-2.247,8.313]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.51,0.72],[4.59,6.56,0.58],[7.46,9.43,0.58],[10.33,12.3,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-129-amsterdam",
  name: "Nieuwe Kerkstraat 129 (Amsterdam)",
  description: "Nieuwe Kerkstraat 129 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02742/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
