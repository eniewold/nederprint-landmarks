// Pand bij Keizersgracht (178683) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178683",
  origin: [121612.76,486282.12],
  groundHeight: 43.735,
  groundSamplePoints: [[0.73,-2.217],[0.298,-2.356]],
  groundNapM: 0.745,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.183,-0.654,-0.55],
      [-0.545,-1.208,-0.55],
      [-1.19,0.652,-0.55],
      [0.538,1.204,-0.55],
      [-0.545,-1.208,1.188],
      [1.183,-0.654,1.192],
      [0.538,1.204,1.197],
      [-1.19,0.652,1.195],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[0.538,1.204],[-1.19,0.651]],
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
  slug: "pand-bij-keizersgracht-178683-amsterdam",
  name: "Pand bij Keizersgracht (178683)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001349/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
