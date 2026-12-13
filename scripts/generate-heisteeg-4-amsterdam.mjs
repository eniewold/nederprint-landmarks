// Heisteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176934",
  origin: [121032.24,486893.04],
  groundHeight: 44.521,
  groundSamplePoints: [[1.142,-4.505],[0.0,-4.857],[2.283,-4.152],[1.451,-5.508]],
  groundNapM: 1.531,
  parts: [
  {
    vertices: [
      [-3.03,2.41,-0.55],
      [0.841,3.791,-0.55],
      [1.515,3.968,-0.55],
      [3.028,-2.494,-0.55],
      [-1.539,-3.904,-0.55],
      [-0.408,-3.555,-0.55],
      [-2.831,1.57,-0.55],
      [-3.03,2.41,10.617],
      [-2.831,1.57,8.532],
      [-2.831,1.57,10.609],
      [1.515,3.968,10.83],
      [0.841,3.791,10.8],
      [3.028,-2.494,10.764],
      [-1.539,-3.904,7.772],
      [-0.408,-3.555,10.606],
      [-2.655,1.65,10.618],
      [-2.655,1.65,8.99],
      [-1.72,0.923,10.641],
    ],
    faces: [
      [1,2,3],
      [6,5,4],
      [6,0,1],
      [6,3,5],
      [3,6,1],
      [8,0,6],
      [8,9,7],
      [0,8,7],
      [1,11,2],
      [10,2,11],
      [2,10,12],
      [12,3,2],
      [0,7,1],
      [11,1,7],
      [13,6,4],
      [6,13,8],
      [13,4,5],
      [5,14,13],
      [15,16,17],
      [9,8,16],
      [16,15,9],
      [14,5,3],
      [3,12,14],
      [8,17,16],
      [17,8,13],
      [17,13,14],
      [7,9,15],
      [10,11,12],
      [14,12,17],
      [7,15,11],
      [17,12,11],
      [17,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.54,-3.92],[3.027,-2.51]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.62,0.518],[4.7,6.61,0.518],[7.51,9.43,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.07,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "heisteeg-4-amsterdam",
  name: "Heisteeg 4 (Amsterdam)",
  description: "Heisteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003364?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
