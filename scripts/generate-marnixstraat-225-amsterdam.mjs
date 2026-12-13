// Marnixstraat 225 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174114",
  origin: [120342.35,487782.52],
  groundHeight: 44.292,
  groundSamplePoints: [[-4.01,1.627],[-5.274,-1.57],[-2.746,4.825],[-4.986,2.014]],
  groundNapM: 1.302,
  parts: [
  {
    vertices: [
      [0.207,-7.534,-0.55],
      [-5.28,-5.275,-0.55],
      [-0.222,7.516,-0.55],
      [5.287,5.257,-0.55],
      [-3.503,-0.781,-0.55],
      [-2.941,0.641,-0.55],
      [-2.246,2.397,-0.55],
      [0.207,-7.534,17.092],
      [5.287,5.257,17.111],
      [-0.87,-0.197,15.108],
      [-0.87,-0.197,14.337],
      [-1.101,0.894,13.878],
      [-0.222,7.516,12.675],
      [-5.28,-5.275,12.67],
      [-1.815,-0.049,15.48],
      [-1.815,-0.049,14.767],
      [-1.815,-0.049,13.641],
      [-2.246,2.397,12.673],
      [-2.941,0.641,15.28],
      [-1.68,-0.633,13.894],
      [-3.503,-0.781,12.672],
      [-1.878,0.224,15.176],
    ],
    faces: [
      [4,0,1],
      [3,5,6],
      [6,2,3],
      [5,0,4],
      [0,5,3],
      [3,8,7],
      [7,0,3],
      [10,11,9],
      [2,12,3],
      [8,3,12],
      [13,1,0],
      [0,7,13],
      [15,16,10],
      [15,9,14],
      [9,15,10],
      [17,2,6],
      [2,17,12],
      [17,6,5],
      [5,18,17],
      [15,19,16],
      [13,4,1],
      [4,13,20],
      [20,5,4],
      [5,20,18],
      [15,14,21],
      [10,16,19],
      [12,17,11],
      [7,8,10],
      [20,13,19],
      [12,11,8],
      [7,19,13],
      [10,8,11],
      [10,19,7],
      [15,21,18],
      [18,20,19],
      [19,15,18],
      [17,18,21],
      [9,11,21],
      [21,14,9],
      [17,21,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.226,7.526],[-5.283,-5.264]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.53,0.562],[4.61,6.6,0.562],[7.5,9.49,0.562],[10.39,12.38,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.02,
    sill: false,
    ledge: 4.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-225-amsterdam",
  name: "Marnixstraat 225 (Amsterdam)",
  description: "Marnixstraat 225 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02179/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
