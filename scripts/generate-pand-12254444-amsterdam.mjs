// Pand 12254444 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254444",
  origin: [121913.32,486840.25],
  groundHeight: 43.974,
  groundSamplePoints: [[1.531,2.258],[2.724,1.449],[0.338,3.067],[2.121,3.127]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [-3.153,0.473,-0.55],
      [-1.612,2.746,-0.55],
      [3.159,-0.489,-0.55],
      [1.617,-2.764,-0.55],
      [-1.612,2.746,3.165],
      [-3.153,0.473,3.197],
      [3.159,-0.489,3.108],
      [1.617,-2.764,3.14],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.159,-0.477],[-1.612,2.759]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.615]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254444-amsterdam",
  name: "Pand 12254444 (Amsterdam)",
  description: "Pand 12254444 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03719/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
