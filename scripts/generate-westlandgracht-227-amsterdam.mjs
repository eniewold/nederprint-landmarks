// Westlandgracht 227 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120270",
  origin: [118142.6,484641.44],
  groundHeight: 43.688,
  groundSamplePoints: [[-7.052,-0.025],[-7.058,1.563],[-7.047,-1.612],[-8.102,-0.028]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [-5.714,3.141,-0.55],
      [5.687,3.178,-0.55],
      [5.708,-3.17,-0.55],
      [-5.692,-3.21,-0.55],
      [2.215,-3.182,-0.55],
      [2.391,3.168,-0.55],
      [0.047,-3.189,-0.55],
      [-1.913,-3.196,-0.55],
      [-1.94,3.153,-0.55],
      [-0.022,3.159,-0.55],
      [-0.022,3.159,15.381],
      [-1.94,3.153,17.611],
      [-5.692,-3.21,14.516],
      [-1.913,-3.196,17.635],
      [5.708,-3.17,12.765],
      [5.687,3.178,12.675],
      [-5.714,3.141,14.497],
      [0.047,-3.189,15.356],
      [2.215,-3.182,12.802],
      [2.215,-3.182,15.241],
      [2.391,3.168,12.71],
      [2.391,3.168,15.252],
    ],
    faces: [
      [8,3,0],
      [6,9,4],
      [2,5,1],
      [5,2,4],
      [3,8,7],
      [5,4,9],
      [9,7,8],
      [7,9,6],
      [8,11,10],
      [10,9,8],
      [12,3,7],
      [7,13,12],
      [1,15,2],
      [14,2,15],
      [16,0,3],
      [3,12,16],
      [0,16,8],
      [11,8,16],
      [18,6,4],
      [18,19,17],
      [6,18,17],
      [17,7,6],
      [7,17,13],
      [14,4,2],
      [4,14,18],
      [5,20,15],
      [15,1,5],
      [9,10,20],
      [20,5,9],
      [21,20,10],
      [20,21,18],
      [19,18,21],
      [12,13,11],
      [11,16,12],
      [10,11,17],
      [13,17,11],
      [10,17,19],
      [19,21,10],
      [14,15,20],
      [20,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.713,3.155],[-5.691,-3.195]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.81,0.65],[6.82,8.63,0.65],[9.64,11.44,0.65],[12.45,14.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.9,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-227-amsterdam",
  name: "Westlandgracht 227",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_08-04-28_00110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
