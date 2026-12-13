// Lange Niezel 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178549",
  origin: [121739.36,487557.86],
  groundHeight: 43.964,
  groundSamplePoints: [[2.819,4.72],[1.827,5.317],[3.81,4.122],[3.361,5.619]],
  groundNapM: 0.974,
  parts: [
  {
    vertices: [
      [0.544,4.391,-0.55],
      [3.761,2.462,-0.55],
      [3.812,2.548,-0.55],
      [4.105,2.371,-0.55],
      [-0.078,-4.666,-0.55],
      [-4.078,-2.285,-0.55],
      [0.139,4.763,-0.55],
      [0.595,4.475,-0.55],
      [-0.313,4.006,-0.55],
      [3.663,1.63,-0.55],
      [3.663,1.63,13.482],
      [3.663,1.63,12.613],
      [-0.313,4.006,12.483],
      [-0.313,4.006,13.431],
      [3.812,2.548,12.482],
      [3.761,2.462,12.496],
      [4.105,2.371,12.492],
      [-0.078,-4.666,13.535],
      [0.544,4.391,12.39],
      [0.595,4.475,12.376],
      [0.139,4.763,12.36],
      [-4.078,-2.285,13.484],
    ],
    faces: [
      [9,5,8],
      [0,6,7],
      [1,2,3],
      [5,9,4],
      [6,0,8],
      [1,3,9],
      [9,8,0],
      [0,1,9],
      [12,13,11],
      [10,11,13],
      [14,2,1],
      [1,15,14],
      [2,14,3],
      [16,3,14],
      [3,16,9],
      [11,9,16],
      [11,10,17],
      [4,9,11],
      [11,17,4],
      [7,19,0],
      [18,0,19],
      [0,18,1],
      [15,1,18],
      [6,20,7],
      [19,7,20],
      [20,6,8],
      [8,12,20],
      [12,8,5],
      [12,21,13],
      [21,12,5],
      [21,5,4],
      [4,17,21],
      [18,19,20],
      [16,14,15],
      [18,20,12],
      [11,16,15],
      [18,12,11],
      [11,15,18],
      [10,13,21],
      [21,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.104,2.368],[0.139,4.759]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.28,0.58],[7.18,9.03,0.58],[9.93,11.78,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.42,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-20-amsterdam",
  name: "Lange Niezel 20 (Amsterdam)",
  description: "Lange Niezel 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01796/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
