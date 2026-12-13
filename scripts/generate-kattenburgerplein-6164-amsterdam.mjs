// Kattenburgerplein 61–64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181335",
  origin: [122926.49,487125.72],
  groundHeight: 45.296,
  groundSamplePoints: [[-6.017,-3.076],[-6.435,-2.267],[-5.599,-3.886],[-6.95,-3.558]],
  groundNapM: 2.306,
  parts: [
  {
    vertices: [
      [3.852,4.119,-0.55],
      [5.621,0.72,-0.55],
      [-3.981,-4.066,-0.55],
      [-5.651,-0.827,-0.55],
      [-4.744,-2.587,-0.55],
      [0.921,2.594,-0.55],
      [4.842,2.217,-0.55],
      [3.852,4.119,13.12],
      [0.921,2.594,13.001],
      [2.525,1.056,15.096],
      [2.525,1.056,14.654],
      [0.921,2.594,13.727],
      [-5.651,-0.827,13.757],
      [-3.981,-4.066,12.681],
      [5.621,0.72,12.711],
      [-4.744,-2.587,15.047],
      [4.842,2.217,14.778],
      [4.842,2.217,15.112],
    ],
    faces: [
      [5,4,3],
      [6,5,0],
      [5,6,1],
      [5,2,4],
      [2,5,1],
      [5,8,0],
      [7,0,8],
      [8,11,10],
      [9,10,11],
      [3,12,8],
      [8,5,3],
      [11,8,12],
      [13,2,1],
      [1,14,13],
      [12,3,4],
      [4,15,12],
      [0,7,6],
      [16,6,7],
      [16,17,14],
      [1,6,14],
      [16,14,6],
      [13,4,2],
      [4,13,15],
      [10,9,16],
      [17,16,9],
      [7,8,10],
      [10,16,7],
      [11,12,15],
      [15,9,11],
      [9,15,13],
      [9,14,17],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.653,-0.838],[-3.982,-4.076]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.7,0.65],[7.71,9.95,0.65],[10.96,13.2,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.84,
    sill: false,
    ledge: 3.8,
  },
  {
    line: [[5.62,0.709],[3.85,4.109]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.19,0.72],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.84,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgerplein-6164-amsterdam",
  name: "Kattenburgerplein 61–64 (Amsterdam)",
  description: "Kattenburgerplein 61–64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01618/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003977?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
