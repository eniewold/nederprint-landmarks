// Czaar Peterstraat 171 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185398",
  origin: [123926.4,487132.55],
  groundHeight: 43.972,
  groundSamplePoints: [[4.005,-3.939],[4.734,-3.216],[3.275,-4.663],[4.744,-4.685]],
  groundNapM: 0.982,
  parts: [
  {
    vertices: [
      [1.595,-4.426,-0.55],
      [-4.775,1.973,-0.55],
      [-3.355,3.382,-0.55],
      [-2.629,2.65,-0.55],
      [-1.125,4.128,-0.55],
      [4.513,-1.533,-0.55],
      [1.686,1.306,-0.55],
      [-1.21,-1.608,-0.55],
      [-2.988,0.178,-0.55],
      [0.038,2.96,-0.55],
      [-2.629,2.65,12.905],
      [-3.355,3.382,11.166],
      [-1.125,4.128,12.809],
      [-4.775,1.973,11.272],
      [-2.988,0.178,15.544],
      [0.038,2.96,15.59],
      [4.513,-1.533,14.85],
      [1.686,1.306,17.093],
      [1.595,-4.426,14.939],
      [-1.21,-1.608,17.165],
    ],
    faces: [
      [7,5,0],
      [3,1,2],
      [3,4,9],
      [5,7,6],
      [1,3,8],
      [7,9,6],
      [9,8,3],
      [8,9,7],
      [2,11,3],
      [10,3,11],
      [3,10,12],
      [12,4,3],
      [13,1,8],
      [8,14,13],
      [1,13,11],
      [11,2,1],
      [4,12,9],
      [15,9,12],
      [6,17,16],
      [16,5,6],
      [16,0,5],
      [0,16,18],
      [9,15,6],
      [17,6,15],
      [14,8,7],
      [7,19,14],
      [18,7,0],
      [7,18,19],
      [11,13,10],
      [15,12,14],
      [14,10,13],
      [10,14,12],
      [17,15,19],
      [14,19,15],
      [16,17,19],
      [19,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.595,-4.428],[4.513,-1.534]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.73,0.58],[8.63,11.11,0.58],[12.01,14.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.13,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-171-12185398-amsterdam",
  name: "Czaar Peterstraat 171 (Amsterdam)",
  description: "Czaar Peterstraat 171 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00412/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
