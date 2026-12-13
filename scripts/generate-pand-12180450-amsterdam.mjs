// Pand 12180450 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180450",
  origin: [122435.37,486100.58],
  groundHeight: 43.261,
  groundSamplePoints: [[-1.26,3.863],[0.38,4.398],[-2.899,3.328],[-1.585,4.861]],
  groundNapM: 0.271,
  parts: [
  {
    vertices: [
      [4.125,-1.514,-0.55],
      [-2.431,-3.653,-0.55],
      [-4.124,1.514,-0.55],
      [2.436,3.652,-0.55],
      [-2.431,-3.653,2.944],
      [4.125,-1.514,2.886],
      [2.436,3.652,3.021],
      [-4.124,1.514,3.079],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[2.439,3.649],[-4.121,1.51]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.34,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.428,-3.657],[4.128,-1.518]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.23,0.531]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.128,-1.518],[2.439,3.649]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.24,0.587]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180450-amsterdam",
  name: "Pand 12180450 (Amsterdam)",
  description: "Pand 12180450 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02677/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
