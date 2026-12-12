// Pand bij Zoutkeetsgracht (230308) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012230308",
  origin: [120879.92,489054.71],
  groundHeight: 44.933,
  groundSamplePoints: [[0.266,2.344],[-0.179,2.392]],
  groundNapM: 1.943,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.776,-1.091,1.27],
      [1.013,0.91,1.27],
      [-0.767,1.101,1.27],
      [-1.008,-0.901,1.27],
      [-1.008,-0.901,-0.55],
      [0.776,-1.091,-0.55],
      [1.013,0.91,-0.55],
      [-0.767,1.101,-0.55],
    ],
    faces: [
      [2,3,0],
      [0,1,2],
      [4,5,0],
      [0,3,4],
      [1,0,5],
      [5,6,1],
      [2,1,6],
      [6,7,2],
      [3,7,4],
      [7,3,2],
      [5,7,6],
      [7,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.008,-0.904],[0.775,-1.095]],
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
  slug: "pand-bij-zoutkeetsgracht-230308-amsterdam",
  name: "Pand bij Zoutkeetsgracht (230308)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000138/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
