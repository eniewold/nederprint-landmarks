// Pand 12181091 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181091",
  origin: [122455.0,486106.82],
  groundHeight: 43.258,
  groundSamplePoints: [[-1.376,4.114],[0.282,4.671],[-3.034,3.556],[-1.711,5.109]],
  groundNapM: 0.268,
  parts: [
  {
    vertices: [
      [-4.265,1.722,-0.55],
      [2.366,3.953,-0.55],
      [4.258,-1.74,-0.55],
      [-2.384,-3.94,-0.55],
      [2.366,3.953,2.894],
      [-4.265,1.722,2.888],
      [4.258,-1.74,2.813],
      [-2.384,-3.94,2.807],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.37,3.949],[-4.261,1.719]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.21,0.539]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.381,-3.943],[4.261,-1.743]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.14,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181091-amsterdam",
  name: "Pand 12181091 (Amsterdam)",
  description: "Pand 12181091 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02672/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
