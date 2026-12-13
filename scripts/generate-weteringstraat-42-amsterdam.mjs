// Weteringstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176831",
  origin: [121035.32,486038.88],
  groundHeight: 43.938,
  groundSamplePoints: [[5.61,-1.27],[5.83,-0.4],[5.39,-2.14],[6.628,-1.527]],
  groundNapM: 0.948,
  parts: [
  {
    vertices: [
      [3.861,-2.683,-0.55],
      [-6.32,-0.142,-0.55],
      [-5.328,1.1,-0.55],
      [-3.134,0.552,-0.55],
      [-2.613,2.633,-0.55],
      [4.741,0.796,-0.55],
      [-3.026,0.981,-0.55],
      [4.294,-0.97,-0.55],
      [-2.937,-0.986,-0.55],
      [-3.134,0.552,6.608],
      [-5.328,1.1,6.383],
      [-2.613,2.633,9.005],
      [-3.026,0.981,6.595],
      [-3.026,0.981,9.626],
      [4.294,-0.97,9.525],
      [4.741,0.796,8.86],
      [-6.32,-0.142,6.362],
      [-2.65,0.882,9.62],
      [-2.65,0.882,6.634],
      [-2.937,-0.986,6.709],
      [-2.937,-0.986,8.657],
      [3.861,-2.683,8.62],
    ],
    faces: [
      [6,4,5],
      [7,0,8],
      [8,1,2],
      [7,6,5],
      [6,7,8],
      [8,2,3],
      [6,8,3],
      [2,10,3],
      [9,3,10],
      [12,4,6],
      [12,13,11],
      [4,12,11],
      [5,15,7],
      [14,7,15],
      [16,2,1],
      [2,16,10],
      [20,18,19],
      [18,20,17],
      [19,8,0],
      [19,21,20],
      [21,19,0],
      [7,14,21],
      [21,0,7],
      [16,1,8],
      [8,19,16],
      [4,11,15],
      [15,5,4],
      [13,12,18],
      [18,17,13],
      [12,6,3],
      [3,9,12],
      [17,20,14],
      [21,14,20],
      [15,11,17],
      [17,14,15],
      [13,17,11],
      [19,18,9],
      [10,16,19],
      [12,9,18],
      [9,10,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.861,-2.679],[4.741,0.801]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.87,0.58],[6.77,8.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.01,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringstraat-42-amsterdam",
  name: "Weteringstraat 42 (Amsterdam)",
  description: "Weteringstraat 42 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00324/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
