// Weteringschans 155 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175056",
  origin: [121130.24,485889.75],
  groundHeight: 43.433,
  groundSamplePoints: [[2.268,6.979],[3.928,6.548],[0.608,7.41],[2.533,7.995]],
  groundNapM: 0.443,
  parts: [
  {
    vertices: [
      [-1.4,-0.066,-0.55],
      [-4.411,1.141,-0.55],
      [-4.676,1.303,-0.55],
      [-1.391,6.549,-0.55],
      [5.25,4.823,-0.55],
      [0.059,-7.937,-0.55],
      [-4.21,-6.757,-0.55],
      [4.353,5.056,-0.55],
      [-0.928,-7.665,-0.55],
      [-4.411,1.141,10.323],
      [-1.4,-0.066,10.639],
      [-1.391,6.549,10.393],
      [-4.676,1.303,10.293],
      [4.353,5.056,10.965],
      [5.25,4.823,8.24],
      [-4.21,-6.757,10.636],
      [0.059,-7.937,7.943],
      [-0.928,-7.665,10.964],
    ],
    faces: [
      [3,1,2],
      [0,3,7],
      [0,4,5],
      [0,8,6],
      [3,0,1],
      [0,5,8],
      [4,0,7],
      [9,1,0],
      [0,10,9],
      [12,3,2],
      [3,12,11],
      [12,2,1],
      [1,9,12],
      [3,11,7],
      [13,7,11],
      [7,13,14],
      [14,4,7],
      [15,0,6],
      [0,15,10],
      [4,14,16],
      [16,5,4],
      [15,6,8],
      [8,17,15],
      [16,8,5],
      [8,16,17],
      [10,15,17],
      [12,9,11],
      [13,11,10],
      [10,17,13],
      [9,10,11],
      [16,14,17],
      [13,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.249,4.81],[-1.391,6.535]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.6,0.65],[7.61,9.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.4,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-155-amsterdam",
  name: "Weteringschans 155",
  description: "De gevel aan de waterzijde is circa 6,86 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/07/TMX7316010203-000355/pano_0000_000295/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
