// Jan van Riebeekstraat 23–25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106081",
  origin: [118908.76,487093.16],
  groundHeight: 43.613,
  groundSamplePoints: [[-6.328,-1.656],[-6.097,-2.95],[-6.559,-0.362],[-7.362,-1.841]],
  groundNapM: 0.623,
  parts: [
  {
    vertices: [
      [5.516,-2.224,-0.55],
      [-4.537,-4.013,-0.55],
      [-5.46,1.162,-0.55],
      [-4.409,2.582,-0.55],
      [4.64,3.881,-0.55],
      [1.651,-2.912,-0.55],
      [0.367,3.268,-0.55],
      [1.651,-2.912,15.007],
      [1.651,-2.912,12.694],
      [0.367,3.268,12.784],
      [0.367,3.268,15.017],
      [-4.409,2.582,15.134],
      [-5.46,1.162,15.163],
      [-4.537,-4.013,15.158],
      [4.64,3.881,12.673],
      [5.516,-2.224,12.594],
    ],
    faces: [
      [2,5,1],
      [5,3,6],
      [5,6,4],
      [5,4,0],
      [3,5,2],
      [9,10,7],
      [7,8,9],
      [3,11,9],
      [9,6,3],
      [10,9,11],
      [13,2,1],
      [2,13,12],
      [8,1,5],
      [8,7,13],
      [1,8,13],
      [6,9,14],
      [14,4,6],
      [11,3,2],
      [2,12,11],
      [4,14,15],
      [15,0,4],
      [15,5,0],
      [5,15,8],
      [7,10,11],
      [12,13,7],
      [7,11,12],
      [14,9,8],
      [8,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.461,1.169],[-4.537,-4.007]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.76,0.65],[9.77,11.61,0.65],[12.62,14.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.11,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-van-riebeekstraat-2325-amsterdam",
  name: "Jan van Riebeekstraat 23–25",
  description: "De gevel aan de waterzijde is circa 5,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-53-19_00047/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
