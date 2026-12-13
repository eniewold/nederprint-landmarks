// Pand 12181082 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181082",
  origin: [122459.87,486108.44],
  groundHeight: 43.252,
  groundSamplePoints: [[-1.375,4.125],[-2.15,3.867],[-0.599,4.382],[-1.705,5.121]],
  groundNapM: 0.262,
  parts: [
  {
    vertices: [
      [2.49,-2.332,-0.55],
      [-0.612,-3.36,-0.55],
      [-2.504,2.333,-0.55],
      [0.597,3.362,-0.55],
      [-0.612,-3.36,2.835],
      [2.49,-2.332,2.754],
      [0.597,3.362,2.744],
      [-2.504,2.333,2.825],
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
    line: [[0.601,3.358],[-2.5,2.329]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.609,-3.363],[2.494,-2.335]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181082-amsterdam",
  name: "Pand 12181082 (Amsterdam)",
  description: "Pand 12181082 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02672/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
