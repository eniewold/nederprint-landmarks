// Zoutkeetsplein 66–74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088665",
  origin: [120843.87,489105.31],
  groundHeight: 44.453,
  groundSamplePoints: [[1.576,-7.185],[0.119,-7.497],[3.033,-6.873],[1.796,-8.212]],
  groundNapM: 1.463,
  parts: [
  {
    vertices: [
      [4.207,-5.238,-0.55],
      [-1.621,-6.486,-0.55],
      [-4.207,5.243,-0.55],
      [1.622,6.491,-0.55],
      [3.86,-3.661,-0.55],
      [2.81,-5.537,-0.55],
      [1.408,-5.111,15.523],
      [1.408,-5.111,13.637],
      [3.86,-3.661,13.786],
      [3.86,-3.661,15.859],
      [-4.207,5.243,15.31],
      [-1.621,-6.486,15.124],
      [1.622,6.491,16.02],
      [4.207,-5.238,13.441],
      [2.81,-5.537,13.464],
      [2.81,-5.537,15.664],
    ],
    faces: [
      [4,2,3],
      [5,4,0],
      [4,1,2],
      [1,4,5],
      [6,7,8],
      [8,9,6],
      [11,2,1],
      [2,11,10],
      [2,10,3],
      [12,3,10],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [4,8,13],
      [13,0,4],
      [13,5,0],
      [5,13,14],
      [14,1,5],
      [14,15,11],
      [1,14,11],
      [7,6,15],
      [15,14,7],
      [12,10,9],
      [6,9,10],
      [11,15,6],
      [11,6,10],
      [13,8,14],
      [7,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.621,-6.489],[4.207,-5.241]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.72],[4.78,6.88,0.58],[7.78,9.89,0.58],[10.79,12.89,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.53,
    sill: true,
    ledge: 4.22,
    top: {"center":2.98,"width":4.88,"peak":15.92,"eave":13.38,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutkeetsplein-6674-amsterdam",
  name: "Zoutkeetsplein 66–74",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00168/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
