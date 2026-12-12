// Kloveniersburgwal 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171172",
  origin: [121648.57,487035.35],
  groundHeight: 43.841,
  groundSamplePoints: [[6.059,-2.868],[6.609,-1.945],[5.509,-3.79],[6.961,-3.405]],
  groundNapM: 0.851,
  parts: [
  {
    vertices: [
      [6.001,-0.331,-0.55],
      [3.8,-4.021,-0.55],
      [-5.768,0.184,-0.55],
      [-4.06,4.079,-0.55],
      [-5.021,1.889,-0.55],
      [4.858,-2.245,-0.55],
      [-4.06,4.079,11.038],
      [-5.021,1.889,14.261],
      [3.8,-4.021,11.321],
      [4.858,-2.245,14.116],
      [6.001,-0.331,11.139],
      [-5.768,0.184,11.716],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [0,10,5],
      [9,5,10],
      [11,4,2],
      [4,11,7],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.799,-4.021],[6.0,-0.331]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.32,6.1,0.58],[7.0,8.77,0.58],[9.67,11.45,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.09,
    sill: true,
    ledge: 3.76,
    top: {"center":2.15,"width":3.22,"peak":14.48,"eave":11.94,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-52-amsterdam",
  name: "Kloveniersburgwal 52",
  description: "De gevel aan de waterzijde is circa 4,3 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/02/13/TMX7316010203-002962/pano_0000_000179/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
