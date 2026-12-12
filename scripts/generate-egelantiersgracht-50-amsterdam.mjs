// Egelantiersgracht 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168887",
  origin: [120655.71,487744.93],
  groundHeight: 43.254,
  groundSamplePoints: [[3.379,-9.056],[4.748,-8.585],[2.011,-9.526],[3.721,-10.049]],
  groundNapM: 0.264,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 26 m².",
  parts: [
  {
    vertices: [
      [-0.903,1.663,-0.55],
      [-0.985,1.884,-0.55],
      [2.206,3.01,-0.55],
      [5.678,-6.83,-0.55],
      [0.205,-8.713,-0.55],
      [-3.158,0.813,-0.55],
      [2.609,-7.886,-0.55],
      [-0.903,1.663,14.75],
      [-3.158,0.813,10.284],
      [-0.985,1.884,14.754],
      [5.678,-6.83,9.342],
      [2.206,3.01,9.288],
      [0.205,-8.713,9.875],
      [2.609,-7.886,14.585],
    ],
    faces: [
      [0,3,6],
      [0,4,5],
      [0,1,2],
      [4,0,6],
      [3,0,2],
      [5,8,0],
      [7,0,8],
      [7,1,0],
      [1,7,9],
      [2,11,3],
      [10,3,11],
      [1,9,11],
      [11,2,1],
      [12,5,4],
      [5,12,8],
      [10,6,3],
      [6,10,13],
      [12,4,6],
      [6,13,12],
      [13,7,8],
      [8,12,13],
      [11,9,7],
      [13,10,7],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.204,-8.72],[5.677,-6.838]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.94,0.72],[5.02,7.15,0.58],[8.05,10.17,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.81,
    sill: true,
    ledge: 4.46,
    top: {"center":2.89,"width":4.71,"peak":14.2,"eave":10.66,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-50-amsterdam",
  name: "Egelantiersgracht 50",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
