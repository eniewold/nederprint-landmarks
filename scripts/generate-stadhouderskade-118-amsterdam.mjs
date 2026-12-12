// Stadhouderskade 118 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159070",
  origin: [121727.43,485626.88],
  groundHeight: 44.1,
  groundSamplePoints: [[-2.493,6.994],[-3.897,6.514],[-1.09,7.474],[-2.833,7.987]],
  groundNapM: 1.11,
  parts: [
  {
    vertices: [
      [4.822,-4.871,-0.55],
      [-0.692,-6.685,-0.55],
      [-4.864,4.746,-0.55],
      [0.752,6.666,-0.55],
      [3.359,-0.726,-0.55],
      [-1.927,-3.299,-0.55],
      [3.359,-0.726,16.019],
      [3.359,-0.726,15.887],
      [0.752,6.666,15.486],
      [-0.738,-2.845,16.118],
      [-0.738,-2.845,15.858],
      [-4.864,4.746,15.554],
      [-1.927,-3.299,15.868],
      [-1.927,-3.299,16.136],
      [-0.692,-6.685,15.425],
      [4.822,-4.871,15.348],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [3,8,4],
      [7,4,8],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [11,2,5],
      [12,13,11],
      [11,5,12],
      [9,12,10],
      [12,9,13],
      [2,11,8],
      [8,3,2],
      [14,5,1],
      [5,14,12],
      [15,1,0],
      [1,15,14],
      [4,7,15],
      [15,0,4],
      [9,6,8],
      [11,13,9],
      [9,8,11],
      [12,14,10],
      [15,7,10],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.751,6.677],[-4.864,4.756]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.44,6.37,0.58],[7.27,9.2,0.58],[10.1,12.03,0.58],[12.93,14.85,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.49,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-118-amsterdam",
  name: "Stadhouderskade 118",
  description: "De gevel aan de waterzijde is circa 5,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_09-14-27_00181/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
