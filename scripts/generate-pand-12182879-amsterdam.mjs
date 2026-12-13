// Pand 12182879 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182879",
  origin: [121963.82,485840.08],
  groundHeight: 44.725,
  groundSamplePoints: [[-1.183,4.66],[1.647,5.371],[-4.012,3.949],[-1.439,5.678]],
  groundNapM: 1.735,
  parts: [
  {
    vertices: [
      [6.562,-1.913,-0.55],
      [-4.869,-4.784,-0.55],
      [-6.513,1.918,-0.55],
      [4.804,4.76,-0.55],
      [-4.869,-4.784,2.615],
      [6.562,-1.913,2.66],
      [4.804,4.76,2.622],
      [-6.513,1.918,2.577],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.805,4.772],[-6.513,1.929]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,1.91,0.564]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.868,-4.773],[6.563,-1.902]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,1.94,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.513,1.929],[-4.868,-4.773]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.91,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.563,-1.902],[4.805,4.772]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.95,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182879-amsterdam",
  name: "Pand 12182879 (Amsterdam)",
  description: "Pand 12182879 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
