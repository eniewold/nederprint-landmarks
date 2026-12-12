// Pand bij Nieuwe Achtergracht (181096) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181096",
  origin: [122522.26,486244.76],
  groundHeight: 44.51,
  groundSamplePoints: [[-0.677,2.25],[-0.246,2.38]],
  groundNapM: 1.52,
  courts: 0,
  parts: [
  {
    vertices: [
      [-0.573,-1.213,1.311],
      [1.151,-0.693,1.311],
      [0.572,1.221,1.311],
      [-1.152,0.699,1.311],
      [-1.152,0.699,-0.55],
      [-0.573,-1.213,-0.55],
      [1.151,-0.693,-0.55],
      [0.572,1.221,-0.55],
    ],
    faces: [
      [2,3,0],
      [0,1,2],
      [0,4,5],
      [4,0,3],
      [5,6,1],
      [1,0,5],
      [2,1,6],
      [6,7,2],
      [3,2,7],
      [7,4,3],
      [5,7,6],
      [7,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.569,-1.216],[1.154,-0.695]],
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
  slug: "pand-bij-nieuwe-achtergracht-181096-amsterdam",
  name: "Pand bij Nieuwe Achtergracht (181096)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000900/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
