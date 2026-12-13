// Oudebrugsteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178622",
  origin: [121658.99,487593.62],
  groundHeight: 45.064,
  groundSamplePoints: [[3.309,4.444],[4.191,3.825],[2.428,5.063],[3.913,5.303]],
  groundNapM: 2.074,
  parts: [
  {
    vertices: [
      [0.878,4.275,-0.55],
      [3.991,2.276,-0.55],
      [4.1,2.445,-0.55],
      [4.393,2.254,-0.55],
      [4.297,2.106,-0.55],
      [-0.57,-4.408,-0.55],
      [-4.341,-2.063,-0.55],
      [0.672,4.43,-0.55],
      [0.77,4.582,-0.55],
      [0.987,4.444,-0.55],
      [4.393,2.254,11.918],
      [4.1,2.445,11.907],
      [4.297,2.106,11.926],
      [3.991,2.276,11.916],
      [0.878,4.275,11.808],
      [0.987,4.444,11.8],
      [-4.341,-2.063,12.138],
      [-0.57,-4.408,12.265],
      [0.77,4.582,11.792],
      [0.672,4.43,11.8],
    ],
    faces: [
      [4,2,3],
      [1,4,5],
      [0,6,7],
      [7,8,9],
      [2,4,1],
      [7,9,0],
      [0,1,5],
      [6,0,5],
      [2,11,3],
      [10,3,11],
      [3,10,4],
      [12,4,10],
      [0,14,1],
      [13,1,14],
      [11,2,1],
      [1,13,11],
      [9,15,0],
      [14,0,15],
      [16,6,5],
      [5,17,16],
      [8,18,9],
      [15,9,18],
      [18,8,7],
      [7,19,18],
      [19,7,6],
      [6,16,19],
      [4,12,5],
      [17,5,12],
      [19,16,14],
      [15,18,19],
      [10,11,12],
      [17,12,13],
      [14,15,19],
      [13,12,11],
      [17,14,16],
      [17,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.297,2.101],[0.77,4.578]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.29,0.72],[5.37,7.82,0.58],[8.72,11.16,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.8,
    sill: true,
    ledge: 4.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-3-amsterdam",
  name: "Oudebrugsteeg 3 (Amsterdam)",
  description: "Oudebrugsteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track11_Sphere_00006/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
