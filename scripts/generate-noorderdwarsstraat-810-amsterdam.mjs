// Noorderdwarsstraat 8–10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179206",
  origin: [121388.72,486066.31],
  groundHeight: 43.858,
  groundSamplePoints: [[6.085,-1.005],[5.621,-2.95],[6.548,0.941],[7.106,-1.248]],
  groundNapM: 0.868,
  parts: [
  {
    vertices: [
      [3.844,-4.57,-0.55],
      [-6.621,-2.24,-0.55],
      [-5.687,1.946,-0.55],
      [-3.399,1.435,-0.55],
      [-2.985,3.295,-0.55],
      [-1.467,2.956,-0.55],
      [-1.074,4.722,-0.55],
      [5.697,3.213,-0.55],
      [-1.074,4.722,12.077],
      [-1.467,2.956,12.079],
      [5.697,3.213,12.208],
      [-6.621,-2.24,12.012],
      [3.844,-4.57,12.214],
      [-2.985,3.295,12.05],
      [-3.399,1.435,12.052],
      [-5.687,1.946,12.007],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,3,0],
      [0,5,7],
      [5,0,3],
      [8,6,5],
      [5,9,8],
      [6,8,7],
      [10,7,8],
      [11,1,0],
      [0,12,11],
      [4,13,5],
      [9,5,13],
      [13,4,3],
      [3,14,13],
      [7,10,0],
      [12,0,10],
      [2,15,3],
      [14,3,15],
      [15,2,1],
      [1,11,15],
      [9,13,14],
      [10,8,9],
      [11,12,14],
      [14,15,11],
      [10,9,12],
      [14,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.845,-4.583],[5.698,3.199]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.86,0.604],[4.05,5.87,0.604],[6.88,8.7,0.604],[9.71,11.52,0.604]],
    depth: 0.41,
    arch: 0,
    crown: 12.16,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[-5.687,1.932],[-6.62,-2.254]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72],[4.0,5.77,0.65],[6.78,8.56,0.65],[9.57,11.34,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderdwarsstraat-810-amsterdam",
  name: "Noorderdwarsstraat 8–10 (Amsterdam)",
  description: "Noorderdwarsstraat 8–10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01055/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003888?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
