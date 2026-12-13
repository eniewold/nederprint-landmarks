// Pand 12176992 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176992",
  origin: [120972.14,488994.43],
  groundHeight: 44.09,
  groundSamplePoints: [[-0.42,4.759],[0.943,4.88],[-1.782,4.638],[-0.513,5.805]],
  groundNapM: 1.1,
  parts: [
  {
    vertices: [
      [3.033,-3.171,-0.55],
      [-2.418,-3.656,-0.55],
      [-3.026,3.176,-0.55],
      [2.425,3.661,-0.55],
      [-2.418,-3.656,2.947],
      [3.033,-3.171,3.271],
      [2.425,3.661,3.111],
      [-3.026,3.176,2.787],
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
    line: [[2.425,3.657],[-3.025,3.172]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.591]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.033,-3.174],[2.425,3.657]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.44,0.528]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.417,-3.659],[3.033,-3.174]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.32,0.591]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176992-amsterdam",
  name: "Pand 12176992 (Amsterdam)",
  description: "Pand 12176992 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00481/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
