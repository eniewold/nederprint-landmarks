// Pand bij Jacob van Lennepkanaal (202611) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012202611",
  origin: [119814.78,486459.55],
  groundHeight: 43.413,
  groundSamplePoints: [[-0.987,3.283],[-0.967,2.141]],
  groundNapM: 0.423,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.228,-0.525,-0.55],
      [-0.412,-1.262,-0.55],
      [-1.233,0.553,-0.55],
      [0.407,1.29,-0.55],
      [-0.412,-1.262,1.238],
      [1.228,-0.525,1.236],
      [0.407,1.29,1.251],
      [-1.233,0.553,1.254],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.413,-1.274],[1.227,-0.538]],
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
  slug: "pand-bij-jacob-van-lennepkanaal-202611-amsterdam",
  name: "Pand bij Jacob van Lennepkanaal (202611)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000120/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
