// Zandstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178145",
  origin: [121799.2,487012.48],
  groundHeight: 43.726,
  groundSamplePoints: [[-4.232,1.819],[-2.809,4.101],[-5.654,-0.463],[-5.123,2.374]],
  groundNapM: 0.736,
  parts: [
  {
    vertices: [
      [-0.241,5.671,-0.55],
      [5.955,3.449,-0.55],
      [0.225,-5.663,-0.55],
      [-5.93,-3.46,-0.55],
      [-4.706,-1.495,-0.55],
      [1.386,-3.817,-0.55],
      [3.866,0.128,-0.55],
      [-2.319,2.335,-0.55],
      [3.866,0.128,16.643],
      [3.866,0.128,16.108],
      [5.955,3.449,12.932],
      [1.386,-3.817,14.444],
      [1.386,-3.817,3.738],
      [-4.706,-1.495,14.502],
      [-4.706,-1.495,3.731],
      [0.225,-5.663,4.088],
      [-0.241,5.671,13.007],
      [-2.319,2.335,16.115],
      [-2.319,2.335,16.728],
      [-5.93,-3.46,4.103],
    ],
    faces: [
      [0,1,6],
      [4,5,2],
      [2,3,4],
      [7,0,6],
      [7,5,4],
      [5,7,6],
      [1,10,6],
      [9,6,10],
      [8,9,10],
      [6,9,12],
      [12,5,6],
      [11,12,9],
      [11,14,12],
      [14,11,13],
      [5,12,2],
      [15,2,12],
      [16,0,7],
      [17,18,16],
      [16,7,17],
      [8,17,9],
      [17,8,18],
      [14,4,3],
      [3,19,14],
      [0,16,10],
      [10,1,0],
      [15,3,2],
      [3,15,19],
      [14,7,4],
      [14,13,17],
      [7,14,17],
      [18,8,16],
      [10,16,8],
      [12,14,15],
      [19,15,14],
      [11,9,17],
      [17,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.954,3.449],[-0.241,5.67]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.505],[4.36,6.49,0.505],[7.5,9.64,0.505],[10.65,12.78,0.505]],
    depth: 0.41,
    arch: 0,
    crown: 13.42,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-26-amsterdam",
  name: "Zandstraat 26 (Amsterdam)",
  description: "Zandstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
