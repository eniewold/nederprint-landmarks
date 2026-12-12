// Singel 349 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176320",
  origin: [121028.44,486972.77],
  groundHeight: 43.558,
  groundSamplePoints: [[-4.876,-0.241],[-4.964,-0.977],[-4.788,0.495],[-5.919,-0.117]],
  groundNapM: 0.568,
  parts: [
  {
    vertices: [
      [-3.359,1.085,-0.55],
      [3.231,3.226,-0.55],
      [2.481,-2.545,-0.55],
      [-3.711,-1.857,-0.55],
      [-1.76,1.605,-0.55],
      [0.07,2.199,-0.55],
      [-0.349,-2.231,-0.55],
      [-3.566,-0.642,-0.55],
      [3.231,3.226,8.348],
      [0.07,2.199,12.891],
      [-3.566,-0.642,8.573],
      [-3.711,-1.857,8.576],
      [-3.359,1.085,11.281],
      [-3.566,-0.642,10.928],
      [2.481,-2.545,8.85],
      [-0.349,-2.231,13.046],
      [-1.76,1.605,10.729],
      [-1.76,1.605,10.585],
      [-1.329,1.09,11.232],
      [-1.329,1.09,10.413],
      [-1.907,0.643,10.546],
      [-1.696,1.528,10.682],
    ],
    faces: [
      [5,1,2],
      [7,6,3],
      [4,7,0],
      [6,4,5],
      [6,5,2],
      [4,6,7],
      [5,9,8],
      [8,1,5],
      [10,7,3],
      [3,11,10],
      [10,0,7],
      [10,13,12],
      [0,10,12],
      [1,8,2],
      [14,2,8],
      [11,3,6],
      [6,15,11],
      [14,6,2],
      [6,14,15],
      [0,12,17],
      [17,4,0],
      [16,17,12],
      [4,17,5],
      [9,5,17],
      [19,20,18],
      [13,10,20],
      [16,21,17],
      [19,18,21],
      [14,8,9],
      [9,15,14],
      [20,10,11],
      [18,15,9],
      [9,17,21],
      [15,20,11],
      [9,21,18],
      [20,15,18],
      [12,13,20],
      [21,16,20],
      [20,19,21],
      [12,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.36,1.07],[-3.712,-1.873]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.35,6.03,0.58],[6.93,8.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.24,
    sill: true,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-349-amsterdam",
  name: "Singel 349",
  description: "De gevel aan de waterzijde is circa 2,96 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01393/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
