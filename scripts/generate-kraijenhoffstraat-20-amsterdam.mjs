// Kraijenhoffstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185490",
  origin: [123828.61,486889.08],
  groundHeight: 43.943,
  groundSamplePoints: [[-4.227,4.252],[-2.349,6.118],[-6.105,2.386],[-4.967,4.997]],
  groundNapM: 0.953,
  parts: [
  {
    vertices: [
      [0.482,7.037,-0.55],
      [7.032,0.449,-0.55],
      [-0.479,-7.015,-0.55],
      [-7.031,-0.428,-0.55],
      [7.032,0.449,10.213],
      [0.482,7.037,10.229],
      [-0.479,-7.015,10.213],
      [-7.031,-0.428,10.229],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,5],
      [5,0,3],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.481,7.027],[-7.031,-0.438]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.46,0.613],[4.65,6.74,0.613],[7.75,9.83,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 10.19,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-0.48,-7.025],[7.032,0.44]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.18,0.613],[4.37,6.45,0.613],[7.46,9.53,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-20-amsterdam",
  name: "Kraijenhoffstraat 20 (Amsterdam)",
  description: "Kraijenhoffstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00144/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
