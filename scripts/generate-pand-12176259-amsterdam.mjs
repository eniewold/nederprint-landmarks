// Pand 12176259 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176259",
  origin: [121066.77,488785.83],
  groundHeight: 44.082,
  groundSamplePoints: [[0.416,4.567],[-0.919,4.692],[1.752,4.441],[0.515,5.612]],
  groundNapM: 1.092,
  parts: [
  {
    vertices: [
      [-2.38,3.476,-0.55],
      [2.962,2.974,-0.55],
      [2.397,-3.468,-0.55],
      [-2.986,-2.963,-0.55],
      [2.397,-3.468,3.445],
      [2.962,2.974,3.422],
      [-2.986,-2.963,3.773],
      [-2.38,3.476,3.748],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.962,2.972],[-2.381,3.473]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.581]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.986,-2.965],[2.397,-3.47]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.585]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.397,-3.47],[2.962,2.972]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.78,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.381,3.473],[-2.986,-2.965]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176259-amsterdam",
  name: "Pand 12176259 (Amsterdam)",
  description: "Pand 12176259 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00622/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
