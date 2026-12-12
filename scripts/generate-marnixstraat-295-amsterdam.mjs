// Marnixstraat 295 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169029",
  origin: [120246.38,487501.71],
  groundHeight: 44.116,
  groundSamplePoints: [[5.708,-1.377],[5.958,-0.253],[5.457,-2.5]],
  groundNapM: 1.126,
  parts: [
  {
    vertices: [
      [3.893,-3.339,-0.55],
      [-4.874,-1.204,-0.55],
      [-3.842,3.355,-0.55],
      [4.895,1.155,-0.55],
      [4.419,-0.981,-0.55],
      [-4.345,1.133,-0.55],
      [-4.345,1.133,10.966],
      [-4.874,-1.204,7.941],
      [-3.842,3.355,8.143],
      [4.419,-0.981,11.008],
      [4.895,1.155,8.296],
      [3.893,-3.339,7.957],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,3],
      [10,3,8],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.889,-3.33],[4.891,1.164]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.03,0.72],[3.66,5.31,0.65],[6.34,8.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.9,
    sill: false,
    ledge: 3.27,
    top: {"center":2.3,"width":3.52,"peak":11.29,"eave":8.75,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-295-amsterdam",
  name: "Marnixstraat 295",
  description: "De gevel aan de waterzijde is circa 4,6 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
