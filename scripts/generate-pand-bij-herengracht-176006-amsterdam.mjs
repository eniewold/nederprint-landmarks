// Pand bij Herengracht (176006) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176006",
  origin: [121070.84,487644.9],
  groundHeight: 43.522,
  groundSamplePoints: [[2.029,-1.146],[2.243,-0.755]],
  groundNapM: 0.532,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.273,0.291,-0.55],
      [0.417,-1.274,-0.55],
      [-1.262,-0.28,-0.55],
      [-0.407,1.285,-0.55],
      [1.273,0.291,1.225],
      [-0.407,1.285,1.227],
      [-1.262,-0.28,1.234],
      [0.417,-1.274,1.232],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [5,3,2],
      [2,6,5],
      [7,2,1],
      [2,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.407,1.279],[-1.263,-0.286]],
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
  slug: "pand-bij-herengracht-176006-amsterdam",
  name: "Pand bij Herengracht (176006)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
