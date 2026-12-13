// Pand 12174257 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174257",
  origin: [120402.21,487594.71],
  groundHeight: 43.82,
  groundSamplePoints: [[-3.219,-1.152],[-2.956,-1.878],[-3.483,-0.426],[-4.206,-1.51]],
  groundNapM: 0.83,
  parts: [
  {
    vertices: [
      [2.483,-0.769,-0.55],
      [-1.419,-2.153,-0.55],
      [-2.474,0.752,-0.55],
      [1.451,2.142,-0.55],
      [-1.419,-2.153,2.482],
      [2.483,-0.769,2.566],
      [1.451,2.142,2.5],
      [-2.474,0.752,2.417],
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
    line: [[-2.477,0.761],[-1.423,-2.144]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.447,2.152],[-2.477,0.761]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.423,-2.144],[2.48,-0.76]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174257-amsterdam",
  name: "Pand 12174257 (Amsterdam)",
  description: "Pand 12174257 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00624/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
