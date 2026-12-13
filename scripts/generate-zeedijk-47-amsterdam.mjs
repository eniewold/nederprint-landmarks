// Zeedijk 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182551",
  origin: [121904.9,487594.83],
  groundHeight: 45.087,
  groundSamplePoints: [[-6.003,2.951],[-6.226,1.906],[-5.78,3.995],[-7.03,3.17]],
  groundNapM: 2.097,
  parts: [
  {
    vertices: [
      [-4.886,0.469,-0.55],
      [-4.415,2.66,-0.55],
      [-4.685,2.807,-0.55],
      [-4.291,4.772,-0.55],
      [-4.237,4.762,-0.55],
      [5.73,-1.225,-0.55],
      [3.918,-4.459,-0.55],
      [5.021,-2.49,-0.55],
      [-4.685,2.807,12.524],
      [-4.415,2.66,12.526],
      [-4.291,4.772,9.567],
      [-4.237,4.762,9.542],
      [5.73,-1.225,10.344],
      [-4.886,0.469,8.984],
      [3.918,-4.459,8.859],
      [5.021,-2.49,12.582],
    ],
    faces: [
      [4,2,3],
      [1,4,5],
      [7,6,0],
      [2,4,1],
      [1,7,0],
      [7,1,5],
      [8,2,1],
      [1,9,8],
      [10,3,2],
      [2,8,10],
      [3,10,11],
      [11,4,3],
      [4,11,5],
      [12,5,11],
      [14,0,6],
      [0,14,13],
      [5,12,7],
      [15,7,12],
      [7,15,14],
      [14,6,7],
      [13,1,0],
      [1,13,9],
      [8,9,10],
      [11,10,9],
      [15,12,11],
      [15,11,9],
      [9,13,14],
      [14,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.237,4.758],[-5.129,0.58]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.66,0.72],[4.74,6.69,0.58],[7.59,9.53,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 10.17,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.919,-4.463],[5.73,-1.228]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.69,0.72],[4.77,6.73,0.58],[7.63,9.58,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-47-amsterdam",
  name: "Zeedijk 47 (Amsterdam)",
  description: "Zeedijk 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00099/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
