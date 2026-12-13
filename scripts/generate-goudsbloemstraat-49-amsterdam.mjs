// Goudsbloemstraat 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172082",
  origin: [120840.79,488222.47],
  groundHeight: 43.439,
  groundSamplePoints: [[-1.777,6.337],[-4.067,5.785],[0.513,6.89],[-2.023,7.358]],
  groundNapM: 0.449,
  parts: [
  {
    vertices: [
      [3.12,6.141,-0.55],
      [3.79,5.751,-0.55],
      [5.993,-3.932,-0.55],
      [-3.59,-6.24,-0.55],
      [-6.041,3.932,-0.55],
      [-3.59,-6.24,12.9],
      [5.993,-3.932,12.906],
      [3.79,5.751,12.923],
      [-6.041,3.932,12.917],
      [3.12,6.141,12.924],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,3,2],
      [2,6,5],
      [1,7,6],
      [6,2,1],
      [5,4,3],
      [4,5,8],
      [4,8,0],
      [9,0,8],
      [0,9,7],
      [7,1,0],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.12,6.13],[-6.041,3.92]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.67],[4.23,6.22,0.65],[7.23,9.23,0.65],[10.24,12.24,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.88,
    sill: false,
    ledge: 3.56,
  },
  {
    line: [[5.993,-3.943],[3.79,5.739]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.03,0.688],[4.22,6.22,0.65],[7.23,9.22,0.65],[10.23,12.23,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-49-amsterdam",
  name: "Goudsbloemstraat 49 (Amsterdam)",
  description: "Goudsbloemstraat 49 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01502/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
