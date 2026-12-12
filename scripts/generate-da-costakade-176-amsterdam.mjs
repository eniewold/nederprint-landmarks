// Da Costakade 176 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153600",
  origin: [119993.09,486725.45],
  groundHeight: 44.102,
  groundSamplePoints: [[7.323,3.23],[6.688,4.732],[7.958,1.727],[8.925,2.136]],
  groundNapM: 1.112,
  parts: [
  {
    vertices: [
      [-7.373,0.312,-0.55],
      [4.809,5.72,-0.55],
      [7.35,-0.29,-0.55],
      [-4.77,-5.71,-0.55],
      [-0.863,3.202,-0.55],
      [6.008,2.883,-0.55],
      [-6.033,-2.787,-0.55],
      [-3.74,1.925,-0.55],
      [4.809,5.72,14.756],
      [-0.863,3.202,14.674],
      [-0.863,3.202,16.775],
      [0.037,1.725,16.469],
      [-3.74,1.925,14.633],
      [-3.74,1.925,16.89],
      [-7.373,0.312,14.58],
      [-2.834,0.307,16.564],
      [-6.033,-2.787,18.108],
      [-4.77,-5.71,14.897],
      [6.008,2.883,17.972],
      [7.35,-0.29,14.498],
    ],
    faces: [
      [4,1,5],
      [7,3,6],
      [6,0,7],
      [2,4,5],
      [3,4,2],
      [3,7,4],
      [4,9,1],
      [8,1,9],
      [10,11,9],
      [12,13,10],
      [4,7,12],
      [12,10,9],
      [9,4,12],
      [0,14,7],
      [12,7,14],
      [13,12,15],
      [14,0,6],
      [6,16,14],
      [17,6,3],
      [6,17,16],
      [1,8,5],
      [18,5,8],
      [5,18,19],
      [19,2,5],
      [19,3,2],
      [3,19,17],
      [8,9,11],
      [12,14,15],
      [18,8,11],
      [16,15,14],
      [18,11,16],
      [15,16,11],
      [18,16,19],
      [17,19,16],
      [10,13,15],
      [15,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.349,-0.301],[4.809,5.709]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.48,0.72],[5.56,8.07,0.58],[8.96,11.48,0.58],[11.85,14.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.26,
    sill: true,
    ledge: 4.72,
    top: {"center":3.26,"width":5.44,"peak":19.17,"eave":15.11,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-176-amsterdam",
  name: "Da Costakade 176",
  description: "De gevel aan de waterzijde is circa 6,52 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01621/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
