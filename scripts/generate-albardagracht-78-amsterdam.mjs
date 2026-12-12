// Albardagracht 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240143",
  origin: [115299.88,488243.17],
  groundHeight: 42.763,
  groundSamplePoints: [[0.117,-5.994],[1.469,-5.965],[-1.235,-6.023],[0.139,-7.044]],
  groundNapM: -0.227,
  parts: [
  {
    vertices: [
      [-2.787,4.607,-0.55],
      [2.598,4.715,-0.55],
      [2.796,-4.583,-0.55],
      [-2.612,-4.698,-0.55],
      [2.746,-2.203,-0.55],
      [-2.673,-1.45,-0.55],
      [2.746,-2.203,9.004],
      [2.746,-2.203,6.024],
      [2.598,4.715,9.105],
      [-0.53,-1.328,9.056],
      [-0.53,-1.328,6.052],
      [2.796,-4.583,5.964],
      [-2.787,4.607,9.168],
      [-2.673,-1.45,6.053],
      [-2.673,-1.45,9.08],
      [-2.612,-4.698,5.971],
    ],
    faces: [
      [3,4,2],
      [4,3,5],
      [5,0,1],
      [4,5,1],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [4,7,11],
      [11,2,4],
      [13,0,5],
      [13,14,12],
      [0,13,12],
      [9,13,10],
      [13,9,14],
      [0,12,8],
      [8,1,0],
      [11,3,2],
      [3,11,15],
      [15,5,3],
      [5,15,13],
      [9,6,8],
      [12,14,9],
      [9,8,12],
      [7,10,11],
      [15,11,10],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.616,-4.702],[2.793,-4.587]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.94,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-78-amsterdam",
  name: "Albardagracht 78",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02171/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
