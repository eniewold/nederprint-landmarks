// Nellie van Kolstraat 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110944",
  origin: [115739.58,488215.59],
  groundHeight: 42.143,
  groundSamplePoints: [[-0.541,4.889],[1.459,4.928],[-2.541,4.85],[-0.561,5.938]],
  groundNapM: -0.847,
  parts: [
  {
    vertices: [
      [-4.516,3.459,-0.55],
      [3.483,3.616,-0.55],
      [3.643,-4.611,-0.55],
      [-0.432,-4.69,-0.55],
      [-0.491,-1.691,-0.55],
      [-4.414,-1.769,-0.55],
      [3.58,-1.376,-0.55],
      [-1.965,-1.72,-0.55],
      [-4.516,3.459,5.747],
      [-4.414,-1.769,5.668],
      [-1.965,-1.72,3.018],
      [-1.965,-1.72,5.67],
      [-0.491,-1.691,3.026],
      [-0.432,-4.69,3.052],
      [3.643,-4.611,3.073],
      [3.58,-1.376,3.045],
      [3.483,3.616,5.751],
      [3.58,-1.376,5.677],
    ],
    faces: [
      [4,0,1],
      [4,2,3],
      [0,7,5],
      [2,4,6],
      [0,4,7],
      [6,4,1],
      [9,0,5],
      [0,9,8],
      [10,5,7],
      [10,11,9],
      [5,10,9],
      [12,4,3],
      [3,13,12],
      [13,3,2],
      [2,14,13],
      [6,15,2],
      [14,2,15],
      [0,8,1],
      [16,1,8],
      [1,16,15],
      [15,6,1],
      [17,15,16],
      [11,10,15],
      [15,17,11],
      [10,7,4],
      [4,12,10],
      [8,9,11],
      [17,16,11],
      [8,11,16],
      [13,14,12],
      [15,10,12],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.485,3.617],[-4.514,3.461]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.7,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "nellie-van-kolstraat-7-amsterdam",
  name: "Nellie van Kolstraat 7",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_11-19-33_00639/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
