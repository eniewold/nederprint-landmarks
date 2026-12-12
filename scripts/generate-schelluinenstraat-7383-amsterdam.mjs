// Schelluinenstraat 73–83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076182",
  origin: [127195.25,478524.86],
  groundHeight: 41.736,
  groundSamplePoints: [[5.834,0.74],[5.335,0.766],[6.333,0.714],[6.173,0.501]],
  groundNapM: -1.254,
  parts: [
  {
    vertices: [
      [-5.944,-3.547,-0.55],
      [-5.523,4.504,-0.55],
      [5.002,3.956,-0.55],
      [4.766,-0.557,-0.55],
      [6.763,-0.66,-0.55],
      [6.58,-4.203,-0.55],
      [5.833,-0.612,-0.55],
      [4.349,-4.087,-0.55],
      [4.499,-1.208,11.285],
      [4.499,-1.208,3.884],
      [5.816,-1.202,2.806],
      [5.816,-1.202,11.289],
      [-5.523,4.504,11.262],
      [-5.944,-3.547,11.258],
      [5.002,3.956,11.289],
      [4.766,-0.557,11.286],
      [6.58,-4.203,2.088],
      [6.763,-0.66,2.048],
      [5.833,-0.612,11.289],
      [5.833,-0.612,2.81],
      [4.349,-4.087,3.917],
      [4.349,-4.087,11.284],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,7,0],
      [1,3,0],
      [7,6,5],
      [6,7,3],
      [11,9,10],
      [9,11,8],
      [13,1,0],
      [1,13,12],
      [1,12,2],
      [14,2,12],
      [2,14,15],
      [15,3,2],
      [4,17,5],
      [16,5,17],
      [3,15,19],
      [19,6,3],
      [18,19,15],
      [20,0,7],
      [20,21,13],
      [0,20,13],
      [16,7,5],
      [7,16,20],
      [6,19,17],
      [17,4,6],
      [9,8,20],
      [21,20,8],
      [19,18,11],
      [11,10,19],
      [13,21,8],
      [14,12,15],
      [11,18,15],
      [13,8,12],
      [8,11,15],
      [8,15,12],
      [16,17,10],
      [9,20,10],
      [19,10,17],
      [16,10,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.763,-0.66],[4.766,-0.557]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "schelluinenstraat-7383-amsterdam",
  name: "Schelluinenstraat 73–83",
  description: "De gevel aan de waterzijde is circa 2,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00546/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
