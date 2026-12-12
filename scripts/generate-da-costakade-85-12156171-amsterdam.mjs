// Da Costakade 85 · pand 156171 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156171",
  origin: [119942.62,487040.63],
  groundHeight: 43.991,
  groundSamplePoints: [[-8.196,-2.923],[-7.912,-4.364],[-8.48,-1.482],[-9.227,-3.126]],
  groundNapM: 1.001,
  parts: [
  {
    vertices: [
      [-6.303,-5.546,-0.55],
      [-7.44,0.219,-0.55],
      [5.783,5.416,-0.55],
      [7.908,0.041,-0.55],
      [6.272,-0.602,-0.55],
      [4.215,4.8,-0.55],
      [5.319,3.411,16.205],
      [5.319,3.411,14.904],
      [4.215,4.8,15.943],
      [4.215,4.8,16.216],
      [-7.44,0.219,16.414],
      [5.783,5.416,12.509],
      [6.272,-0.602,16.206],
      [6.272,-0.602,16.143],
      [5.815,3.269,14.074],
      [5.815,3.269,16.198],
      [7.908,0.041,12.559],
      [-6.303,-5.546,16.42],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,6],
      [6,7,8],
      [1,10,8],
      [8,5,1],
      [9,8,10],
      [5,8,11],
      [11,2,5],
      [14,15,13],
      [12,13,15],
      [16,4,3],
      [4,16,13],
      [2,11,3],
      [16,3,11],
      [10,1,0],
      [0,17,10],
      [13,0,4],
      [13,12,17],
      [0,13,17],
      [7,6,15],
      [15,14,7],
      [11,8,7],
      [13,16,14],
      [11,7,14],
      [11,14,16],
      [17,12,10],
      [6,9,12],
      [15,6,12],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.44,0.22],[-6.304,-5.544]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.4,0.65],[7.41,9.51,0.65],[10.52,12.62,0.65],[13.63,15.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.37,
    sill: false,
    ledge: 3.63,
    top: {"center":2.94,"width":4.79,"peak":18.76,"eave":16.22,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-85-12156171-amsterdam",
  name: "Da Costakade 85 · pand 156171",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00978/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
