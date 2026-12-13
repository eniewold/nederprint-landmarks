// Hoogte Kadijk 127 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170340",
  origin: [123053.32,486837.23],
  groundHeight: 45.031,
  groundSamplePoints: [[3.93,6.719],[2.738,7.416],[5.122,6.022],[4.46,7.625]],
  groundNapM: 2.041,
  parts: [
  {
    vertices: [
      [0.863,6.947,-0.55],
      [5.63,4.158,-0.55],
      [-0.853,-6.923,-0.55],
      [-5.644,-4.173,-0.55],
      [-0.187,-5.783,-0.55],
      [-2.182,-6.16,-0.55],
      [0.863,6.947,15.703],
      [-5.644,-4.173,16.082],
      [-2.182,-6.16,13.958],
      [-2.182,-6.16,16.074],
      [-0.187,-5.783,14.634],
      [-0.187,-5.783,16.033],
      [5.63,4.158,15.694],
      [-0.853,-6.923,13.98],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [6,0,3],
      [3,7,6],
      [8,3,5],
      [8,9,7],
      [3,8,7],
      [9,8,10],
      [10,11,9],
      [0,6,12],
      [12,1,0],
      [1,12,10],
      [10,4,1],
      [11,10,12],
      [4,10,13],
      [13,2,4],
      [8,5,2],
      [2,13,8],
      [7,9,11],
      [12,6,11],
      [7,11,6],
      [13,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.641,-4.171],[-0.851,-6.921]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.595],[4.57,6.59,0.58],[7.49,9.51,0.58],[10.41,12.44,0.58],[13.34,15.36,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.0,
    sill: true,
    ledge: 4.01,
  },
  {
    line: [[5.632,4.159],[0.865,6.948]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.41,0.595],[4.49,6.45,0.58],[7.35,9.31,0.58],[10.21,12.17,0.58],[13.07,15.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-127-amsterdam",
  name: "Hoogte Kadijk 127 (Amsterdam)",
  description: "Hoogte Kadijk 127 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00052/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
