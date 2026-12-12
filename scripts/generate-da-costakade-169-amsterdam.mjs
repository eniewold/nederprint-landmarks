// Da Costakade 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164753",
  origin: [120051.44,486753.05],
  groundHeight: 44.578,
  groundSamplePoints: [[-3.673,-1.484],[-4.22,-0.167],[-3.125,-2.802],[-4.642,-1.887]],
  groundNapM: 1.588,
  parts: [
  {
    vertices: [
      [-3.52,1.681,-0.55],
      [1.399,3.511,-0.55],
      [3.6,-2.019,-0.55],
      [2.959,-2.289,-0.55],
      [2.664,-1.754,-0.55],
      [-1.331,-3.59,-0.55],
      [-0.353,-3.14,-0.55],
      [-1.489,-3.208,-0.55],
      [1.399,3.511,16.201],
      [-3.52,1.681,16.1],
      [-1.489,-3.208,12.769],
      [-1.489,-3.208,16.127],
      [-1.103,-2.057,15.18],
      [-1.103,-2.057,16.138],
      [2.664,-1.754,16.212],
      [2.959,-2.289,16.217],
      [3.6,-2.019,16.23],
      [-1.331,-3.59,12.794],
      [-0.353,-3.14,16.15],
      [-0.353,-3.14,16.113],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [6,5,7],
      [6,1,4],
      [0,6,7],
      [1,6,0],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [12,13,11],
      [11,10,12],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [10,7,5],
      [5,17,10],
      [19,6,4],
      [19,14,18],
      [14,19,4],
      [1,8,2],
      [16,2,8],
      [17,5,6],
      [6,19,17],
      [13,12,19],
      [19,18,13],
      [17,12,10],
      [12,17,19],
      [9,11,13],
      [16,8,14],
      [14,15,16],
      [13,18,14],
      [14,8,13],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.521,1.669],[-1.331,-3.601]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.78,4.66,0.72],[5.2,7.91,0.58],[8.81,11.52,0.58],[12.42,15.14,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-169-amsterdam",
  name: "Da Costakade 169",
  description: "De gevel aan de waterzijde is circa 5,71 m breed. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
