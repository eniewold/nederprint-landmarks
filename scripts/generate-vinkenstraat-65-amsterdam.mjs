// Vinkenstraat 65 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176500",
  origin: [120918.38,488387.65],
  groundHeight: 43.792,
  groundSamplePoints: [[4.392,4.726],[6.093,3.149],[2.691,6.302],[5.106,5.496]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [-0.151,-6.87,-0.55],
      [-6.837,-0.576,-0.55],
      [0.072,6.899,-0.55],
      [6.876,0.593,-0.55],
      [1.193,-5.443,-0.55],
      [-5.11,1.293,-0.55],
      [-5.11,1.293,13.928],
      [-5.11,1.293,11.164],
      [1.193,-5.443,11.155],
      [1.193,-5.443,13.834],
      [6.876,0.593,13.841],
      [0.072,6.899,13.935],
      [-6.837,-0.576,11.312],
      [-0.151,-6.87,11.268],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [7,5,1],
      [1,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.876,0.582],[0.072,6.889]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.27,0.664],[4.46,6.69,0.65],[7.7,9.93,0.65],[10.94,13.18,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.82,
    sill: false,
    ledge: 3.79,
  },
  {
    line: [[-6.837,-0.586],[-0.151,-6.881]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.62,0.66],[3.81,5.4,0.65],[6.41,7.99,0.65],[9.0,10.58,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-65-amsterdam",
  name: "Vinkenstraat 65 (Amsterdam)",
  description: "Vinkenstraat 65 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00223/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
