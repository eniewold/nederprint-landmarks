// Pand 12180719 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180719",
  origin: [123669.53,486901.83],
  groundHeight: 43.688,
  groundSamplePoints: [[-2.84,2.856],[-2.34,3.353],[-3.339,2.36],[-3.58,3.601]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [2.891,-0.906,-0.55],
      [0.896,-2.893,-0.55],
      [-2.886,0.907,-0.55],
      [-0.889,2.894,-0.55],
      [0.896,-2.893,2.442],
      [2.891,-0.906,2.438],
      [-0.889,2.894,2.495],
      [-2.886,0.907,2.498],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.889,2.892],[-2.886,0.906]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180719-amsterdam",
  name: "Pand 12180719 (Amsterdam)",
  description: "Pand 12180719 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01989/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
