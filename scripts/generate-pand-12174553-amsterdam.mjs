// Pand 12174553 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174553",
  origin: [120359.48,486936.16],
  groundHeight: 43.685,
  groundSamplePoints: [[-1.152,2.186],[-2.105,1.682],[-0.198,2.689],[-1.642,3.114]],
  groundNapM: 0.695,
  parts: [
  {
    vertices: [
      [1.387,1.986,-0.55],
      [2.439,-0.002,-0.55],
      [-1.378,-2.018,-0.55],
      [-2.429,-0.027,-0.55],
      [2.439,-0.002,3.063],
      [1.387,1.986,3.005],
      [-1.378,-2.018,3.029],
      [-2.429,-0.027,2.97],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.386,1.999],[-2.429,-0.015]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.379,-2.005],[2.439,0.01]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174553-amsterdam",
  name: "Pand 12174553 (Amsterdam)",
  description: "Pand 12174553 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002939/pano_0002_000003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
