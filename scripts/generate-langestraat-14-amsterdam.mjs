// Langestraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175362",
  origin: [121301.38,487983.25],
  groundHeight: 43.365,
  groundSamplePoints: [[7.145,-4.51],[8.378,-2.361],[5.913,-6.658],[8.056,-5.032]],
  groundNapM: 0.375,
  parts: [
  {
    vertices: [
      [-8.381,-0.574,-0.55],
      [-3.374,8.373,-0.55],
      [-1.632,7.266,-0.55],
      [-1.797,6.967,-0.55],
      [8.442,0.454,-0.55],
      [3.511,-8.141,-0.55],
      [5.478,2.339,-0.55],
      [6.888,1.442,-0.55],
      [2.044,-7.207,-0.55],
      [0.644,-6.317,-0.55],
      [-3.374,8.373,3.863],
      [-8.381,-0.574,3.912],
      [8.442,0.454,3.787],
      [6.888,1.442,6.751],
      [-1.797,6.967,3.908],
      [-1.632,7.266,3.907],
      [3.511,-8.141,3.982],
      [0.644,-6.317,4.136],
      [5.478,2.339,4.088],
      [2.044,-7.207,6.78],
    ],
    faces: [
      [8,4,5],
      [3,9,0],
      [3,1,2],
      [9,7,8],
      [4,8,7],
      [1,3,0],
      [7,9,6],
      [6,9,3],
      [10,1,0],
      [0,11,10],
      [7,13,12],
      [12,4,7],
      [2,15,3],
      [14,3,15],
      [1,10,2],
      [15,2,10],
      [4,12,5],
      [16,5,12],
      [11,0,9],
      [9,17,11],
      [3,14,6],
      [18,6,14],
      [17,9,8],
      [8,19,17],
      [16,8,5],
      [8,16,19],
      [6,18,7],
      [13,7,18],
      [12,13,19],
      [19,16,12],
      [10,11,14],
      [14,15,10],
      [17,18,14],
      [17,14,11],
      [13,17,19],
      [17,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.509,-8.135],[8.44,0.459]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.0,0.688]],
    depth: 0.41,
    arch: 0,
    crown: 4.64,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-14-amsterdam",
  name: "Langestraat 14 (Amsterdam)",
  description: "Langestraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
