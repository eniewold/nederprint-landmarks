// Pand bij Oudeschans (182100) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182100",
  origin: [122089.4,487160.7],
  groundHeight: 44.684,
  groundSamplePoints: [[-1.287,1.835],[-0.923,2.09]],
  groundNapM: 1.694,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.241,0.22,1.187],
      [-0.221,-1.236,1.187],
      [1.233,-0.217,1.187],
      [0.215,1.238,1.187],
      [0.215,1.238,-0.55],
      [-1.241,0.22,-0.55],
      [-0.221,-1.236,-0.55],
      [1.233,-0.217,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [0,3,4],
      [4,5,0],
      [5,6,1],
      [1,0,5],
      [6,7,2],
      [2,1,6],
      [2,7,3],
      [4,3,7],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.221,-1.235],[1.234,-0.216]],
    margin: 0.12,
    bays: 1,
    entrance: -1,
    storeys: [[0.1,1.02,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-oudeschans-182100-amsterdam",
  name: "Pand bij Oudeschans (182100)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00487/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
