// Pand 12171520 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171520",
  origin: [120793.19,488947.23],
  groundHeight: 44.439,
  groundSamplePoints: [[2.292,-0.867],[1.779,-2.103],[2.805,0.368],[3.262,-1.27]],
  groundNapM: 1.449,
  parts: [
  {
    vertices: [
      [-0.016,2.83,-0.55],
      [2.072,2.125,-0.55],
      [0.02,-2.817,-0.55],
      [-2.07,-2.112,-0.55],
      [2.072,2.125,2.859],
      [-0.016,2.83,2.895],
      [0.02,-2.817,2.84],
      [-2.07,-2.112,2.876],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.019,-2.82],[2.072,2.121]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.17,0.579]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.016,2.827],[-2.07,-2.116]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.2,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171520-amsterdam",
  name: "Pand 12171520 (Amsterdam)",
  description: "Pand 12171520 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000306/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
