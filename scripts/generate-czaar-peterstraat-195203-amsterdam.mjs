// Czaar Peterstraat 195–203 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180814",
  origin: [123956.67,487162.9],
  groundHeight: 43.958,
  groundSamplePoints: [[4.032,-3.976],[4.786,-3.22],[3.279,-4.733],[4.776,-4.718]],
  groundNapM: 0.968,
  parts: [
  {
    vertices: [
      [1.569,-4.534,-0.55],
      [-4.798,1.897,-0.55],
      [-3.173,3.528,-0.55],
      [-2.47,2.818,-0.55],
      [-1.08,4.213,-0.55],
      [4.584,-1.509,-0.55],
      [-3.698,0.787,-0.55],
      [-0.661,3.789,-0.55],
      [-1.083,-1.855,-0.55],
      [2.005,1.096,-0.55],
      [-2.47,2.818,13.074],
      [-3.173,3.528,13.039],
      [-1.08,4.213,13.102],
      [-4.798,1.897,13.006],
      [-1.083,-1.855,17.301],
      [1.569,-4.534,15.238],
      [4.584,-1.509,15.343],
      [2.005,1.096,17.348],
      [-3.698,0.787,13.062],
      [-0.661,3.789,13.123],
      [-0.661,3.789,15.471],
      [-3.698,0.787,15.461],
    ],
    faces: [
      [1,3,6],
      [3,1,2],
      [3,4,7],
      [9,5,0],
      [6,3,8],
      [3,7,9],
      [9,8,3],
      [8,9,0],
      [2,11,3],
      [10,3,11],
      [10,4,3],
      [4,10,12],
      [13,2,1],
      [2,13,11],
      [15,8,0],
      [8,15,14],
      [5,16,15],
      [15,0,5],
      [9,17,16],
      [16,5,9],
      [13,1,6],
      [6,18,13],
      [4,12,7],
      [19,7,12],
      [19,20,17],
      [9,7,19],
      [19,17,9],
      [18,6,8],
      [18,14,21],
      [14,18,8],
      [18,21,19],
      [20,19,21],
      [15,16,17],
      [17,14,15],
      [14,17,20],
      [20,21,14],
      [11,13,10],
      [19,12,10],
      [18,10,13],
      [18,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.569,-4.536],[4.583,-1.511]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.38,0.58],[7.28,9.21,0.58],[10.11,12.04,0.58],[12.94,14.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.51,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-195203-amsterdam",
  name: "Czaar Peterstraat 195–203 (Amsterdam)",
  description: "Czaar Peterstraat 195–203 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
