// Korte Marnixkade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173753",
  origin: [120630.73,488611.5],
  groundHeight: 44.493,
  groundSamplePoints: [[-4.203,-4.833],[-4.722,-4.073],[-3.684,-5.593],[-5.07,-5.426]],
  groundNapM: 1.503,
  parts: [
  {
    vertices: [
      [-0.511,5.923,-0.55],
      [1.756,4.958,-0.55],
      [4.362,3.903,-0.55],
      [0.019,-6.687,-0.55],
      [-1.203,-4.928,-0.55],
      [-2.05,-5.588,-0.55],
      [-4.127,-2.548,-0.55],
      [-3.304,-1.907,-0.55],
      [-3.559,-1.537,-0.55],
      [-3.304,-1.907,17.916],
      [-4.127,-2.548,17.992],
      [-2.05,-5.588,18.064],
      [-1.203,-4.928,17.986],
      [1.756,4.958,17.287],
      [-0.511,5.923,17.341],
      [-3.559,-1.537,17.907],
      [0.019,-6.687,18.027],
      [4.362,3.903,17.222],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [1,8,0],
      [7,2,4],
      [4,6,7],
      [2,7,1],
      [8,1,7],
      [6,10,9],
      [9,7,6],
      [10,6,5],
      [5,11,10],
      [12,5,4],
      [5,12,11],
      [0,14,13],
      [13,1,0],
      [14,0,8],
      [8,15,14],
      [12,4,3],
      [3,16,12],
      [2,17,3],
      [16,3,17],
      [1,13,17],
      [17,2,1],
      [15,8,7],
      [7,9,15],
      [13,14,15],
      [16,17,12],
      [10,11,12],
      [13,15,9],
      [12,17,9],
      [9,10,12],
      [13,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.56,-1.541],[0.019,-6.691]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.85,0.65],[6.86,8.7,0.65],[9.71,11.54,0.65],[12.55,14.39,0.65],[15.4,17.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.87,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixkade-7-amsterdam",
  name: "Korte Marnixkade 7",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
