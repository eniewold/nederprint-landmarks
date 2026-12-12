// Pand bij Entrepotdok (181552) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181552",
  origin: [122792.99,486857.99],
  groundHeight: 43.465,
  groundSamplePoints: [[-1.152,-1.936],[-0.721,-2.192],[-1.583,-1.68]],
  groundNapM: 0.475,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.396,-1.289,-0.55],
      [-1.326,-0.266,-0.55],
      [-0.406,1.281,-0.55],
      [1.316,0.257,-0.55],
      [0.396,-1.289,1.191],
      [1.316,0.257,1.184],
      [-0.406,1.281,1.176],
      [-1.326,-0.266,1.183],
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
    line: [[-1.323,-0.264],[0.399,-1.288]],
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
  slug: "pand-bij-entrepotdok-181552-amsterdam",
  name: "Pand bij Entrepotdok (181552)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000752/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
