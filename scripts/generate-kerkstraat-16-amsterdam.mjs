// Kerkstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174577",
  origin: [120742.07,486576.08],
  groundHeight: 43.997,
  groundSamplePoints: [[5.825,5.604],[4.734,6.739],[6.917,4.469],[6.582,6.332]],
  groundNapM: 1.007,
  parts: [
  {
    vertices: [
      [-2.668,-6.949,-0.55],
      [-7.036,-2.408,-0.55],
      [2.67,6.925,-0.55],
      [7.035,2.384,-0.55],
      [-7.036,-2.408,12.191],
      [-2.668,-6.949,11.889],
      [7.035,2.384,11.687],
      [2.67,6.925,11.989],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.035,2.398],[2.669,6.939]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.653],[3.93,5.64,0.65],[6.65,8.35,0.65],[9.36,11.07,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.71,
    sill: false,
    ledge: 3.26,
  },
  {
    line: [[-7.036,-2.394],[-2.669,-6.935]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.653],[3.98,5.73,0.65],[6.74,8.5,0.65],[9.51,11.26,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-16-amsterdam",
  name: "Kerkstraat 16 (Amsterdam)",
  description: "Kerkstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00154/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
