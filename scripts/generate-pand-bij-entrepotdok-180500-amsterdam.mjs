// Pand bij Entrepotdok (180500) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180500",
  origin: [123028.5,486724.22],
  groundHeight: 43.52,
  groundSamplePoints: [[-1.058,-1.985],[-1.5,-1.749]],
  groundNapM: 0.53,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.46,-1.271,-0.55],
      [-1.055,-0.458,-0.55],
      [-0.168,1.109,-0.55],
      [1.31,0.317,-0.55],
      [-0.168,1.109,1.185],
      [-1.055,-0.458,1.189],
      [1.31,0.317,1.198],
      [0.46,-1.271,1.203],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,2,1],
      [1,5,4],
      [2,4,3],
      [6,3,4],
      [3,6,0],
      [7,0,6],
      [5,1,0],
      [0,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.304,-0.322],[0.463,-1.269]],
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
  slug: "pand-bij-entrepotdok-180500-amsterdam",
  name: "Pand bij Entrepotdok (180500)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000779/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
