// Sint Nicolaasstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179278",
  origin: [121359.17,487576.78],
  groundHeight: 44.182,
  groundSamplePoints: [[-0.133,-6.995],[0.57,-6.967],[-0.835,-7.022],[-0.092,-8.044]],
  groundNapM: 1.192,
  parts: [
  {
    vertices: [
      [-1.588,-5.714,-0.55],
      [-2.122,4.428,-0.55],
      [2.4,5.236,-0.55],
      [1.221,-5.605,-0.55],
      [-1.529,-5.736,-0.55],
      [2.167,3.088,-0.55],
      [-2.047,2.992,-0.55],
      [-0.125,-5.669,-0.55],
      [-0.125,-5.669,12.44],
      [1.221,-5.605,10.41],
      [-1.588,-5.714,9.902],
      [-1.529,-5.736,10.003],
      [-2.122,4.428,3.71],
      [-2.047,2.992,4.453],
      [-0.485,3.027,12.83],
      [-0.485,3.027,4.553],
      [-2.047,2.992,10.122],
      [2.4,5.236,3.635],
      [2.167,3.088,8.832],
      [2.167,3.088,4.721],
    ],
    faces: [
      [7,4,0],
      [5,6,1],
      [1,2,5],
      [5,3,7],
      [6,7,0],
      [6,5,7],
      [9,7,3],
      [7,9,8],
      [10,0,4],
      [4,11,10],
      [11,4,7],
      [7,8,11],
      [12,1,6],
      [6,13,12],
      [13,16,15],
      [14,15,16],
      [13,6,0],
      [13,10,16],
      [10,13,0],
      [1,12,17],
      [17,2,1],
      [15,14,18],
      [18,19,15],
      [19,18,9],
      [3,5,19],
      [19,9,3],
      [2,17,5],
      [19,5,17],
      [16,10,11],
      [16,8,14],
      [8,16,11],
      [14,8,9],
      [9,18,14],
      [12,13,15],
      [19,17,15],
      [12,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.59,-5.7],[1.22,-5.591]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.39,0.58],[8.29,10.53,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.17,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-nicolaasstraat-22-amsterdam",
  name: "Sint Nicolaasstraat 22 (Amsterdam)",
  description: "Sint Nicolaasstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/29/TMX7316010203-002360/pano_0001_000037/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005017?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
