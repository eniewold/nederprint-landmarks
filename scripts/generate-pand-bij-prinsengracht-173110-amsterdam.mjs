// Pand bij Prinsengracht (173110) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173110",
  origin: [120789.21,487778.2],
  groundHeight: 43.757,
  groundSamplePoints: [[-2.001,1.147],[-2.214,0.773]],
  groundNapM: 0.767,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.252,-0.261,-0.55],
      [-0.402,1.232,-0.55],
      [1.251,0.314,-0.55],
      [0.388,-1.23,-0.55],
      [-0.402,1.232,1.171],
      [-1.252,-0.261,1.157],
      [1.251,0.314,1.184],
      [0.388,-1.23,1.169],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.386,-1.236],[1.217,0.326]],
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
  slug: "pand-bij-prinsengracht-173110-amsterdam",
  name: "Pand bij Prinsengracht (173110)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000316/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
