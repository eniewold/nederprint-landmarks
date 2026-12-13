// Conradstraat 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180875",
  origin: [123915.11,487143.86],
  groundHeight: 43.879,
  groundSamplePoints: [[-3.568,3.772],[-4.325,3.034],[-2.81,4.509],[-4.3,4.524]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [-4.141,1.331,-0.55],
      [-1.11,4.281,-0.55],
      [3.879,-0.869,-0.55],
      [2.247,-2.458,-0.55],
      [2.987,-3.218,-0.55],
      [1.603,-4.565,-0.55],
      [-0.373,-2.537,-0.55],
      [-1.585,-1.292,-0.55],
      [1.43,1.659,-0.55],
      [2.532,0.522,-0.55],
      [-4.141,1.331,14.662],
      [-1.585,-1.292,17.242],
      [1.603,-4.565,12.014],
      [2.987,-3.218,11.919],
      [2.247,-2.458,13.421],
      [-1.11,4.281,14.588],
      [1.43,1.659,17.161],
      [3.879,-0.869,13.309],
      [2.532,0.522,16.056],
      [-0.373,-2.537,16.03],
    ],
    faces: [
      [3,5,6],
      [8,0,1],
      [3,9,2],
      [5,3,4],
      [0,8,7],
      [6,9,3],
      [9,6,7],
      [9,7,8],
      [10,0,7],
      [7,11,10],
      [13,5,4],
      [5,13,12],
      [3,14,13],
      [13,4,3],
      [0,10,15],
      [15,1,0],
      [1,15,8],
      [16,8,15],
      [17,3,2],
      [3,17,14],
      [8,16,18],
      [18,9,8],
      [19,7,6],
      [7,19,11],
      [12,6,5],
      [6,12,19],
      [9,18,17],
      [17,2,9],
      [10,11,16],
      [16,15,10],
      [16,11,18],
      [19,18,11],
      [12,13,14],
      [18,19,17],
      [14,17,19],
      [12,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.111,4.28],[-4.141,1.329]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.84,0.72],[4.92,7.35,0.58],[8.25,10.69,0.58],[11.59,14.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.94,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-140-amsterdam",
  name: "Conradstraat 140 (Amsterdam)",
  description: "Conradstraat 140 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01907/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
