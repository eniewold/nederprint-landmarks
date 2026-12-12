// Prinsengracht 451 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174879",
  origin: [120671.96,487079.26],
  groundHeight: 44.178,
  groundSamplePoints: [[-5.744,0.277],[-5.822,-0.916],[-5.665,1.47],[-6.791,0.346]],
  groundNapM: 1.188,
  parts: [
  {
    vertices: [
      [-4.238,2.591,-0.55],
      [4.637,2.059,-0.55],
      [4.359,-2.403,-0.55],
      [-4.551,-2.181,-0.55],
      [-4.527,-1.808,-0.55],
      [-4.393,0.23,-0.55],
      [4.504,-0.072,-0.55],
      [3.804,-2.39,-0.55],
      [-4.238,2.591,10.114],
      [-4.393,0.23,14.179],
      [4.637,2.059,10.505],
      [4.504,-0.072,14.174],
      [4.359,-2.403,10.214],
      [-4.527,-1.808,13.92],
      [-4.527,-1.808,10.717],
      [-4.551,-2.181,14.169],
      [3.804,-2.39,10.206],
      [3.804,-2.39,13.977],
      [3.845,-2.182,13.837],
      [3.845,-2.182,10.56],
    ],
    faces: [
      [7,4,5],
      [6,0,1],
      [6,2,7],
      [4,7,3],
      [0,6,5],
      [6,7,5],
      [8,0,5],
      [5,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,6],
      [11,6,10],
      [6,11,12],
      [12,2,6],
      [14,4,3],
      [14,15,13],
      [15,14,3],
      [16,3,7],
      [16,17,15],
      [3,16,15],
      [14,5,4],
      [5,14,9],
      [14,13,18],
      [18,19,14],
      [19,18,17],
      [17,16,19],
      [16,7,2],
      [2,12,16],
      [8,9,11],
      [11,10,8],
      [13,15,17],
      [17,18,13],
      [19,12,11],
      [19,9,14],
      [12,19,16],
      [9,19,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.24,2.575],[-4.553,-2.197]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,7.29,0.58],[8.19,10.38,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.02,
    sill: true,
    ledge: 4.54,
    top: {"center":2.39,"width":3.7,"peak":15.61,"eave":10.87,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-451-amsterdam",
  name: "Prinsengracht 451",
  description: "De gevel aan de waterzijde is circa 4,78 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02820/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
