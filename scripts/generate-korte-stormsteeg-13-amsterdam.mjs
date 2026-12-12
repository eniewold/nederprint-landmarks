// Korte Stormsteeg 1–3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171426",
  origin: [121849.63,487512.42],
  groundHeight: 44.975,
  groundSamplePoints: [[-5.34,-1.025],[-5.85,-1.943]],
  groundNapM: 1.985,
  parts: [
  {
    vertices: [
      [-8.341,2.193,-0.55],
      [-6.17,5.922,-0.55],
      [8.268,-2.158,-0.55],
      [6.291,-5.947,-0.55],
      [7.671,-3.303,-0.55],
      [7.14,-4.32,-0.55],
      [-7.575,3.508,-0.55],
      [-6.839,4.774,-0.55],
      [-6.839,4.774,10.364],
      [-7.575,3.508,12.821],
      [-6.17,5.922,10.377],
      [6.291,-5.947,9.266],
      [7.14,-4.32,12.231],
      [8.268,-2.158,10.321],
      [-8.341,2.193,10.367],
      [7.671,-3.303,10.308],
    ],
    faces: [
      [6,3,0],
      [2,7,1],
      [7,2,4],
      [3,6,5],
      [5,7,4],
      [7,5,6],
      [8,7,6],
      [6,9,8],
      [8,1,7],
      [1,8,10],
      [5,12,11],
      [11,3,5],
      [1,10,13],
      [13,2,1],
      [11,0,3],
      [0,11,14],
      [14,6,0],
      [6,14,9],
      [2,13,15],
      [15,4,2],
      [4,15,5],
      [12,5,15],
      [9,14,11],
      [11,12,9],
      [10,8,13],
      [15,13,8],
      [8,9,12],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.171,5.919],[-8.341,2.19]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.55,0.65],[7.56,9.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.33,
    sill: false,
    ledge: 3.75,
    top: {"center":2.16,"width":3.23,"peak":12.72,"eave":10.18,"form":"tuit","depth":0.17},
  },
  {
    line: [[6.29,-5.951],[8.269,-2.161]],
    margin: 0.34,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.21,0.65],[4.4,6.51,0.65],[7.52,9.63,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-stormsteeg-13-amsterdam",
  name: "Korte Stormsteeg 1–3",
  description: "De gevel aan de waterzijde is circa 4,31 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01548/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
