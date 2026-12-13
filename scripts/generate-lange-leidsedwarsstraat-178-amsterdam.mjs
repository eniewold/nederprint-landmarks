// Lange Leidsedwarsstraat 178 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172913",
  origin: [120864.11,486223.36],
  groundHeight: 44.317,
  groundSamplePoints: [[6.213,5.661],[6.804,5.004],[5.623,6.319],[5.432,4.96]],
  groundNapM: 1.327,
  parts: [
  {
    vertices: [
      [3.247,5.367,-0.55],
      [5.607,2.736,-0.55],
      [-3.94,-5.78,-0.55],
      [-5.363,-4.182,-0.55],
      [-3.721,-2.72,-0.55],
      [-4.65,-1.677,-0.55],
      [-1.173,-3.312,-0.55],
      [-3.521,-0.67,-0.55],
      [4.296,4.198,-0.55],
      [4.296,4.198,10.023],
      [3.247,5.367,7.436],
      [5.607,2.736,6.948],
      [-3.721,-2.72,6.371],
      [-5.363,-4.182,6.362],
      [-3.94,-5.78,6.568],
      [-3.521,-0.67,6.243],
      [-4.65,-1.677,6.237],
      [-2.449,-1.877,9.903],
      [-2.449,-1.877,6.398],
      [-1.173,-3.312,6.582],
      [-1.173,-3.312,6.896],
      [-3.521,-0.67,7.247],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [7,0,8],
      [8,1,6],
      [2,4,6],
      [6,7,8],
      [7,6,4],
      [0,10,8],
      [9,8,10],
      [8,9,11],
      [11,1,8],
      [3,13,4],
      [12,4,13],
      [13,3,2],
      [2,14,13],
      [5,16,7],
      [15,7,16],
      [16,5,4],
      [4,12,16],
      [20,18,19],
      [18,20,17],
      [15,21,10],
      [0,7,15],
      [15,10,0],
      [21,15,18],
      [18,17,21],
      [14,2,6],
      [6,19,14],
      [19,6,1],
      [19,11,20],
      [11,19,1],
      [9,10,17],
      [21,17,10],
      [12,13,14],
      [15,16,12],
      [14,19,12],
      [15,12,18],
      [18,12,19],
      [20,11,9],
      [9,17,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.608,2.743],[3.247,5.373]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.4,0.72],[5.48,7.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.21,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-178-amsterdam",
  name: "Lange Leidsedwarsstraat 178 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 178 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01311/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
