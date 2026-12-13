// Nieuwe Jonkerstraat 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571664",
  origin: [121992.07,487403.18],
  groundHeight: 44.684,
  groundSamplePoints: [[-3.197,-3.708],[-3.979,-3.003],[-2.415,-4.412],[-3.9,-4.488]],
  groundNapM: 1.694,
  parts: [
  {
    vertices: [
      [3.841,1.31,-0.55],
      [-0.731,-4.11,-0.55],
      [-3.858,-1.292,-0.55],
      [0.797,4.132,-0.55],
      [-2.113,-2.865,-0.55],
      [2.472,2.579,-0.55],
      [2.472,2.579,14.219],
      [0.797,4.132,11.36],
      [-3.858,-1.292,11.336],
      [-2.113,-2.865,14.277],
      [-0.731,-4.11,11.915],
      [3.841,1.31,11.851],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [3,7,5],
      [6,5,7],
      [8,2,4],
      [4,9,8],
      [0,11,1],
      [10,1,11],
      [10,4,1],
      [4,10,9],
      [8,3,2],
      [3,8,7],
      [5,6,11],
      [11,0,5],
      [9,6,8],
      [7,8,6],
      [9,10,11],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.858,-1.296],[-0.73,-4.113]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[4.12,6.01,0.65],[7.02,8.92,0.65],[9.93,11.82,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.46,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-35-amsterdam",
  name: "Nieuwe Jonkerstraat 35 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 35 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000009/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
