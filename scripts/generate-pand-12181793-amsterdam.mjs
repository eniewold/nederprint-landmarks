// Pand 12181793 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181793",
  origin: [121982.14,487382.78],
  groundHeight: 44.974,
  groundSamplePoints: [[1.428,-1.315],[1.969,-0.728],[0.888,-1.902],[2.201,-2.026]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [1.515,0.774,-0.55],
      [-0.646,-1.575,-0.55],
      [-1.522,-0.768,-0.55],
      [0.65,1.571,-0.55],
      [-0.256,0.595,-0.55],
      [0.552,-0.274,-0.55],
      [0.65,1.571,2.387],
      [-0.256,0.595,3.083],
      [1.515,0.774,2.306],
      [-1.522,-0.768,2.321],
      [-0.646,-1.575,2.325],
      [0.552,-0.274,3.05],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [6,3,4],
      [4,7,6],
      [3,6,8],
      [8,0,3],
      [9,4,2],
      [4,9,7],
      [9,2,1],
      [1,10,9],
      [0,8,5],
      [11,5,8],
      [5,11,10],
      [10,1,5],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.646,-1.575],[1.516,0.774]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181793-amsterdam",
  name: "Pand 12181793 (Amsterdam)",
  description: "Pand 12181793 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
