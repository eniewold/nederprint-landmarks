// Egelantiersgracht 592–594 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168087",
  origin: [120368.01,487644.39],
  groundHeight: 43.449,
  groundSamplePoints: [[2.682,-7.714],[3.672,-7.369],[1.692,-8.058],[3.027,-8.705]],
  groundNapM: 0.459,
  parts: [
  {
    vertices: [
      [-4.213,5.74,-0.55],
      [-0.252,7.117,-0.55],
      [4.222,-5.761,-0.55],
      [0.263,-7.137,-0.55],
      [0.227,5.741,-0.55],
      [3.847,-4.68,-0.55],
      [-0.116,-6.047,-0.55],
      [-3.816,4.599,-0.55],
      [-0.252,7.117,12.926],
      [-4.213,5.74,13.08],
      [-3.816,4.599,14.324],
      [3.847,-4.68,14.428],
      [3.847,-4.68,12.935],
      [0.227,5.741,14.425],
      [-0.116,-6.047,14.327],
      [-0.116,-6.047,12.922],
      [0.263,-7.137,13.273],
      [4.222,-5.761,13.283],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [7,0,1],
      [6,4,5],
      [4,6,7],
      [4,7,1],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [4,13,12],
      [12,5,4],
      [11,12,13],
      [14,15,12],
      [12,11,14],
      [1,8,4],
      [13,4,8],
      [16,3,2],
      [2,17,16],
      [5,12,2],
      [17,2,12],
      [15,7,6],
      [15,14,10],
      [7,15,10],
      [15,6,3],
      [3,16,15],
      [9,10,8],
      [13,8,10],
      [11,13,14],
      [10,14,13],
      [17,12,16],
      [15,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.259,-7.127],[4.219,-5.75]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.11,0.72],[4.3,6.36,0.65],[7.37,9.44,0.65],[10.45,12.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.16,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-592594-amsterdam",
  name: "Egelantiersgracht 592–594",
  description: "De gevel aan de waterzijde is circa 4,19 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00775/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
