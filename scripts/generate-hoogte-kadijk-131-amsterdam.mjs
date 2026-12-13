// Hoogte Kadijk 131 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180616",
  origin: [123062.69,486831.76],
  groundHeight: 45.169,
  groundSamplePoints: [[3.923,6.711],[2.758,7.393],[5.087,6.03],[4.453,7.617]],
  groundNapM: 2.179,
  parts: [
  {
    vertices: [
      [-0.924,-6.912,-0.55],
      [-5.574,-4.173,-0.55],
      [0.909,6.907,-0.55],
      [5.567,4.181,-0.55],
      [-0.285,-5.821,-0.55],
      [-4.955,-3.115,-0.55],
      [5.567,4.181,15.507],
      [0.909,6.907,15.467],
      [-0.285,-5.821,15.831],
      [-4.955,-3.115,15.791],
      [-5.574,-4.173,13.123],
      [-0.924,-6.912,13.077],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [10,5,1],
      [5,10,9],
      [7,2,5],
      [5,9,7],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [11,8,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.571,-4.171],[-0.921,-6.911]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.64,4.02,0.584],[4.76,7.02,0.58],[7.87,10.13,0.58],[11.03,13.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.21,
    sill: true,
    ledge: 4.43,
    top: {"center":2.7,"width":4.32,"peak":16.67,"eave":14.06,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.57,4.183],[0.912,6.909]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.35,0.584],[4.43,6.35,0.58],[7.25,9.17,0.58],[10.07,11.99,0.58],[12.89,14.81,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-131-amsterdam",
  name: "Hoogte Kadijk 131 (Amsterdam)",
  description: "Hoogte Kadijk 131 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00627/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
