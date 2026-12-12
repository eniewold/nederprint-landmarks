// Da Costakade 85 · pand 156735 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156735",
  origin: [119943.77,487034.93],
  groundHeight: 43.976,
  groundSamplePoints: [[-8.221,-2.932],[-8.5,-1.519],[-7.943,-4.346],[-9.252,-3.135]],
  groundNapM: 0.986,
  parts: [
  {
    vertices: [
      [-6.34,-5.501,-0.55],
      [-7.453,0.155,-0.55],
      [5.828,5.374,-0.55],
      [7.913,0.101,-0.55],
      [6.875,2.725,-0.55],
      [6.195,-0.574,-0.55],
      [6.479,1.954,16.17],
      [6.479,1.954,13.981],
      [6.875,2.725,12.725],
      [6.875,2.725,16.154],
      [-6.34,-5.501,16.511],
      [6.195,-0.574,16.203],
      [5.828,5.374,16.146],
      [-7.453,0.155,16.471],
      [7.913,0.101,12.541],
      [6.724,1.425,13.877],
      [6.724,1.425,16.171],
      [5.9,0.255,16.2],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [8,9,7],
      [6,7,9],
      [11,0,5],
      [0,11,10],
      [1,13,12],
      [12,2,1],
      [13,1,0],
      [0,10,13],
      [2,12,8],
      [8,4,2],
      [9,8,12],
      [14,5,3],
      [5,14,11],
      [4,8,14],
      [14,3,4],
      [16,17,15],
      [7,6,16],
      [16,15,7],
      [10,11,17],
      [12,13,17],
      [6,9,12],
      [17,16,6],
      [10,17,13],
      [17,6,12],
      [14,8,15],
      [17,11,15],
      [7,15,8],
      [14,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.454,0.156],[-6.34,-5.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.43,0.65],[7.44,9.55,0.65],[10.56,12.67,0.65],[13.68,15.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.43,
    sill: false,
    ledge: 3.64,
    top: {"center":2.88,"width":4.68,"peak":18.82,"eave":16.28,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-85-12156735-amsterdam",
  name: "Da Costakade 85 · pand 156735",
  description: "De gevel aan de waterzijde is circa 5,76 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00977/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
