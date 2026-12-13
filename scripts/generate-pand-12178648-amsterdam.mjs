// Pand 12178648 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178648",
  origin: [121586.78,487093.16],
  groundHeight: 43.838,
  groundSamplePoints: [[-3.274,1.144],[-3.608,0.188],[-2.939,2.099],[-4.265,1.491]],
  groundNapM: 0.848,
  parts: [
  {
    vertices: [
      [1.328,-2.624,-0.55],
      [-2.672,-1.223,-0.55],
      [-1.335,2.598,-0.55],
      [2.665,1.2,-0.55],
      [-2.672,-1.223,3.961],
      [1.328,-2.624,3.974],
      [2.665,1.2,4.002],
      [-1.335,2.598,3.989],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-1.331,2.609],[-2.668,-1.213]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.29,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.332,-2.613],[2.669,1.21]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.3,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.668,-1.213],[1.332,-2.613]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.29,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.669,1.21],[-1.331,2.609]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.31,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178648-amsterdam",
  name: "Pand 12178648 (Amsterdam)",
  description: "Pand 12178648 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01450/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
