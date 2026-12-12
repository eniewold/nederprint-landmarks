// Kattenburgergracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181057",
  origin: [122973.18,487081.06],
  groundHeight: 44.964,
  groundSamplePoints: [[-3.902,-6.926],[-4.769,-6.45],[-4.407,-7.847],[-3.539,-8.322]],
  groundNapM: 1.974,
  parts: [
  {
    vertices: [
      [1.521,6.714,-0.55],
      [4.978,4.792,-0.55],
      [-1.517,-6.683,-0.55],
      [-4.987,-4.781,-0.55],
      [-3.128,-5.799,-0.55],
      [3.529,5.598,-0.55],
      [3.529,5.598,15.557],
      [1.521,6.714,11.583],
      [4.978,4.792,12.522],
      [-4.987,-4.781,11.748],
      [-3.128,-5.799,15.414],
      [-1.517,-6.683,12.053],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.988,-4.791],[-1.518,-6.693]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.06,0.72],[4.25,6.28,0.65],[7.29,9.31,0.65],[10.32,12.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.98,
    sill: false,
    ledge: 3.58,
    top: {"center":1.98,"width":2.88,"peak":15.37,"eave":12.83,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgergracht-13-amsterdam",
  name: "Kattenburgergracht 13",
  description: "De gevel aan de waterzijde is circa 3,96 m breed met tuitgevel. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01606/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
