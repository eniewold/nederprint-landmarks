// Prins Hendrikkade 156 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182753",
  origin: [122304.61,487333.66],
  groundHeight: 45.521,
  groundSamplePoints: [[4.118,4.584],[3.348,5.272],[4.888,3.897],[3.419,3.801]],
  groundNapM: 2.531,
  parts: [
  {
    vertices: [
      [-1.255,-4.394,-0.55],
      [-3.87,-1.136,-0.55],
      [0.98,4.154,-0.55],
      [4.059,1.404,-0.55],
      [2.213,-0.61,-0.55],
      [1.034,-1.897,-0.55],
      [0.369,-2.622,-0.55],
      [-1.95,-3.527,-0.55],
      [-1.746,1.18,-0.55],
      [-0.733,2.285,-0.55],
      [-0.733,2.285,18.1],
      [-1.746,1.18,16.091],
      [0.98,4.154,13.781],
      [2.213,-0.61,18.192],
      [4.059,1.404,13.539],
      [-3.87,-1.136,15.889],
      [-1.255,-4.394,17.438],
      [0.369,-2.622,15.79],
      [0.369,-2.622,16.554],
      [-0.392,-2.548,15.792],
      [1.034,-1.897,15.853],
      [-1.95,-3.527,15.703],
    ],
    faces: [
      [1,6,7],
      [6,0,7],
      [6,1,8],
      [9,2,3],
      [6,8,5],
      [4,8,9],
      [9,3,4],
      [8,4,5],
      [11,9,8],
      [9,11,10],
      [12,2,9],
      [9,10,12],
      [3,14,4],
      [13,4,14],
      [15,8,1],
      [8,15,11],
      [2,12,14],
      [14,3,2],
      [17,18,16],
      [0,6,17],
      [17,16,0],
      [17,19,18],
      [5,20,17],
      [17,6,5],
      [4,13,20],
      [20,5,4],
      [21,1,7],
      [1,21,15],
      [21,7,0],
      [0,16,21],
      [10,13,12],
      [14,12,13],
      [10,11,13],
      [20,13,11],
      [11,15,19],
      [17,20,19],
      [21,19,15],
      [11,19,20],
      [16,18,19],
      [19,21,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.059,1.419],[0.98,4.169]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.72,3.28,0.72],[3.89,5.62,0.58],[6.52,8.26,0.58],[9.16,10.89,0.58],[11.79,13.52,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.44,
    sill: true,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-156-amsterdam",
  name: "Prins Hendrikkade 156 (Amsterdam)",
  description: "Prins Hendrikkade 156 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_04088/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
