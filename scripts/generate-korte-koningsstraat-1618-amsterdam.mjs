// Korte Koningsstraat 16–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182783",
  origin: [122024.39,487194.31],
  groundHeight: 44.746,
  groundSamplePoints: [[4.825,5.327],[3.245,6.815],[6.405,3.84],[5.545,6.092]],
  groundNapM: 1.756,
  parts: [
  {
    vertices: [
      [-0.883,-7.097,-0.55],
      [-7.05,-1.874,-0.55],
      [0.739,7.319,-0.55],
      [7.058,1.399,-0.55],
      [0.739,7.319,12.191],
      [-7.05,-1.874,12.178],
      [-0.883,-7.097,12.187],
      [1.935,-1.723,13.297],
      [1.935,-1.723,12.192],
      [4.018,0.427,12.196],
      [4.018,0.427,13.609],
      [7.058,1.399,12.201],
      [0.911,-1.238,12.926],
      [0.911,-1.238,12.191],
      [3.643,1.656,12.195],
      [3.643,1.656,13.324],
    ],
    faces: [
      [1,2,3],
      [3,0,1],
      [5,2,1],
      [2,5,4],
      [5,1,0],
      [0,6,5],
      [9,10,7],
      [7,8,9],
      [2,4,3],
      [11,3,4],
      [12,13,8],
      [8,7,12],
      [3,11,6],
      [6,0,3],
      [14,15,9],
      [10,9,15],
      [12,14,13],
      [14,12,15],
      [4,5,13],
      [4,13,14],
      [6,13,5],
      [11,4,14],
      [8,13,6],
      [11,14,9],
      [8,6,11],
      [11,9,8],
      [7,10,12],
      [15,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.059,1.369],[0.74,7.32]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.638],[4.05,5.86,0.638],[6.87,8.69,0.638],[9.7,11.51,0.638]],
    depth: 0.41,
    arch: 0,
    crown: 12.15,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[-7.049,-1.874],[-0.883,-7.097]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.85,0.608],[4.04,5.86,0.608],[6.87,8.68,0.608],[9.69,11.5,0.608]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-1618-amsterdam",
  name: "Korte Koningsstraat 16–18 (Amsterdam)",
  description: "Korte Koningsstraat 16–18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01187/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
