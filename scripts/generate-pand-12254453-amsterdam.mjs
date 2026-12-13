// Pand 12254453 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254453",
  origin: [121890.1,486877.89],
  groundHeight: 43.96,
  groundSamplePoints: [[1.519,2.256],[2.746,1.427],[0.293,3.085],[2.107,3.126]],
  groundNapM: 0.97,
  parts: [
  {
    vertices: [
      [1.681,-2.805,-0.55],
      [-3.228,0.522,-0.55],
      [-1.689,2.782,-0.55],
      [3.216,-0.533,-0.55],
      [1.681,-2.805,3.222],
      [3.216,-0.533,3.16],
      [-1.689,2.782,3.147],
      [-3.228,0.522,3.208],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.216,-0.52],[-1.689,2.795]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254453-amsterdam",
  name: "Pand 12254453 (Amsterdam)",
  description: "Pand 12254453 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03748/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
