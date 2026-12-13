// Pand 12165006 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165006",
  origin: [121149.69,488697.82],
  groundHeight: 44.806,
  groundSamplePoints: [[-4.084,0.349],[-3.891,2.602],[-4.277,-1.904],[-5.13,0.439]],
  groundNapM: 1.816,
  parts: [
  {
    vertices: [
      [-2.215,4.719,-0.55],
      [3.109,4.267,-0.55],
      [2.355,-4.738,-0.55],
      [-3.128,-4.281,-0.55],
      [-2.367,4.604,-0.55],
      [-2.223,4.593,-0.55],
      [2.355,-4.738,12.001],
      [3.109,4.267,11.998],
      [-2.367,4.604,11.959],
      [-3.128,-4.281,11.962],
      [-2.223,4.593,11.96],
      [-2.215,4.719,11.96],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [8,4,3],
      [3,9,8],
      [9,3,2],
      [2,6,9],
      [4,8,5],
      [10,5,8],
      [5,11,0],
      [11,5,10],
      [0,11,1],
      [7,1,11],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.353,4.74],[-3.125,-4.272]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.33,0.539],[5.41,7.9,0.539],[8.8,11.28,0.539]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.358,-4.729],[3.113,4.277]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.34,0.539],[5.42,7.92,0.539],[8.82,11.32,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12165006-amsterdam",
  name: "Pand 12165006 (Amsterdam)",
  description: "Pand 12165006 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
