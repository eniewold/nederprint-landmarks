// Herenstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175694",
  origin: [121089.4,487793.03],
  groundHeight: 44.537,
  groundSamplePoints: [[3.614,6.69],[4.581,6.202],[2.646,7.178],[4.087,7.628]],
  groundNapM: 1.547,
  parts: [
  {
    vertices: [
      [1.071,6.467,-0.55],
      [4.941,4.516,-0.55],
      [-1.018,-6.484,-0.55],
      [-4.934,-4.34,-0.55],
      [-3.698,-2.115,-0.55],
      [0.229,-4.183,-0.55],
      [-0.687,-5.874,-0.55],
      [-4.471,-3.505,-0.55],
      [1.071,6.467,11.627],
      [-3.698,-2.115,3.674],
      [-3.698,-2.115,11.528],
      [0.229,-4.183,3.836],
      [0.229,-4.183,11.485],
      [-4.471,-3.505,9.202],
      [-4.471,-3.505,3.637],
      [-4.934,-4.34,9.69],
      [4.941,4.516,11.585],
      [-1.018,-6.484,9.678],
      [-0.687,-5.874,3.792],
      [-0.687,-5.874,9.324],
    ],
    faces: [
      [5,0,1],
      [7,5,6],
      [6,2,3],
      [5,7,4],
      [0,5,4],
      [7,6,3],
      [9,0,4],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [14,7,3],
      [14,15,13],
      [15,14,3],
      [14,4,7],
      [4,14,9],
      [0,8,16],
      [16,1,0],
      [1,16,11],
      [11,5,1],
      [12,11,16],
      [17,3,2],
      [3,17,15],
      [18,19,17],
      [2,6,18],
      [18,17,2],
      [14,13,18],
      [19,18,13],
      [5,11,18],
      [18,6,5],
      [8,10,12],
      [12,16,8],
      [15,17,19],
      [19,13,15],
      [9,14,11],
      [18,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.94,4.509],[1.071,6.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.65,0.58],[8.55,10.91,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.55,
    sill: true,
    ledge: 4.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenstraat-5-amsterdam",
  name: "Herenstraat 5 (Amsterdam)",
  description: "Herenstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/03/20/TMX7316010203-003006/pano_0001_000081/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
