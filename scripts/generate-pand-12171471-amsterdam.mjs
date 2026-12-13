// Pand 12171471 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171471",
  origin: [121951.06,485830.32],
  groundHeight: 44.253,
  groundSamplePoints: [[-0.721,2.825],[0.796,3.199],[-2.238,2.451],[-0.973,3.845]],
  groundNapM: 1.263,
  parts: [
  {
    vertices: [
      [3.426,-0.786,-0.55],
      [-2.622,-2.36,-0.55],
      [-3.432,0.755,-0.55],
      [2.615,2.328,-0.55],
      [3.049,0.662,-0.55],
      [-3.013,-0.858,-0.55],
      [3.049,0.662,3.688],
      [2.615,2.328,2.112],
      [-3.013,-0.858,3.679],
      [-2.622,-2.36,2.25],
      [-3.432,0.755,2.154],
      [3.426,-0.786,2.313],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,7],
      [7,3,2],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.636,2.263],[-3.432,0.766]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.621,-2.349],[3.426,-0.774]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.08,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.432,0.766],[-2.621,-2.349]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.426,-0.774],[2.636,2.263]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171471-amsterdam",
  name: "Pand 12171471 (Amsterdam)",
  description: "Pand 12171471 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03973/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
