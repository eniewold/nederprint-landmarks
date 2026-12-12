// Pand bij Nieuwe Prinsengracht (181832) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181832",
  origin: [122190.47,486281.63],
  groundHeight: 43.496,
  groundSamplePoints: [[-1.03,2.155],[-0.861,3.285]],
  groundNapM: 0.506,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.614,1.193,1.191],
      [-1.126,0.738,1.191],
      [-0.618,-1.197,1.191],
      [1.118,-0.742,1.191],
      [1.118,-0.742,-0.55],
      [0.614,1.193,-0.55],
      [-1.126,0.738,-0.55],
      [-0.618,-1.197,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [0,3,4],
      [4,5,0],
      [0,5,1],
      [6,1,5],
      [6,7,2],
      [2,1,6],
      [7,4,3],
      [3,2,7],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.616,-1.2],[1.12,-0.744]],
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
  slug: "pand-bij-nieuwe-prinsengracht-181832-amsterdam",
  name: "Pand bij Nieuwe Prinsengracht (181832)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000957/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
