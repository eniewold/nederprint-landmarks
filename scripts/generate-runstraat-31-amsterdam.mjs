// Runstraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174942",
  origin: [120661.4,486892.46],
  groundHeight: 44.513,
  groundSamplePoints: [[0.26,5.583],[-0.552,5.624],[1.073,5.541],[0.314,6.631]],
  groundNapM: 1.523,
  parts: [
  {
    vertices: [
      [1.439,-4.348,-0.55],
      [-1.809,-4.14,-0.55],
      [-1.434,4.302,-0.55],
      [1.816,4.135,-0.55],
      [0.808,-4.308,-0.55],
      [-1.769,-3.238,-0.55],
      [0.273,4.215,-0.55],
      [0.273,4.215,10.664],
      [-1.434,4.302,7.866],
      [-0.265,-3.261,10.676],
      [-0.265,-3.261,7.693],
      [0.727,-3.277,7.605],
      [0.727,-3.277,8.905],
      [1.439,-4.348,7.5],
      [1.816,4.135,7.901],
      [-1.769,-3.238,7.827],
      [-1.809,-4.14,7.776],
      [0.808,-4.308,7.535],
      [0.808,-4.308,8.63],
      [-1.769,-3.238,8.216],
    ],
    faces: [
      [5,4,1],
      [6,5,2],
      [5,6,3],
      [4,3,0],
      [4,5,3],
      [2,8,6],
      [7,6,8],
      [12,10,11],
      [10,12,9],
      [3,14,13],
      [13,0,3],
      [16,5,1],
      [5,16,15],
      [6,7,14],
      [14,3,6],
      [18,11,17],
      [11,18,12],
      [19,15,10],
      [10,9,19],
      [15,2,5],
      [15,19,8],
      [2,15,8],
      [17,1,4],
      [1,17,16],
      [13,4,0],
      [17,13,18],
      [4,13,17],
      [7,19,9],
      [19,7,8],
      [10,15,16],
      [17,11,10],
      [10,16,17],
      [7,9,12],
      [13,14,12],
      [12,18,13],
      [7,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.816,4.151],[-1.434,4.318]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.69,0.72],[5.77,8.14,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.78,
    sill: true,
    ledge: 5.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-31-amsterdam",
  name: "Runstraat 31 (Amsterdam)",
  description: "Runstraat 31 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02265/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
