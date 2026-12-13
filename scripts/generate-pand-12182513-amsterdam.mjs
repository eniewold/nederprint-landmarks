// Pand 12182513 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182513",
  origin: [121955.52,486829.59],
  groundHeight: 43.955,
  groundSamplePoints: [[-1.919,-2.843],[-1.073,-3.417],[-2.764,-2.27],[-2.508,-3.712]],
  groundNapM: 0.965,
  parts: [
  {
    vertices: [
      [0.531,-2.885,-0.55],
      [-2.852,-0.591,-0.55],
      [-0.576,2.857,-0.55],
      [2.878,0.576,-0.55],
      [-2.852,-0.591,2.795],
      [0.531,-2.885,2.776],
      [2.878,0.576,2.755],
      [-0.576,2.857,2.774],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.852,-0.579],[0.53,-2.873]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.53,-2.873],[2.878,0.588]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.577,2.869],[-2.852,-0.579]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.878,0.588],[-0.577,2.869]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182513-amsterdam",
  name: "Pand 12182513 (Amsterdam)",
  description: "Pand 12182513 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03711/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
