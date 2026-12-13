// Pand 12169871 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169871",
  origin: [120521.81,486465.11],
  groundHeight: 43.215,
  groundSamplePoints: [[-1.495,1.813],[-0.935,2.277],[-2.055,1.349],[-2.165,2.622]],
  groundNapM: 0.225,
  parts: [
  {
    vertices: [
      [0.487,1.698,-0.55],
      [1.765,0.16,-0.55],
      [-0.477,-1.698,-0.55],
      [-1.753,-0.158,-0.55],
      [1.765,0.16,3.716],
      [0.487,1.698,3.79],
      [-0.477,-1.698,3.918],
      [-1.753,-0.158,3.992],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[0.487,1.702],[-1.754,-0.155]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.15,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169871-amsterdam",
  name: "Pand 12169871 (Amsterdam)",
  description: "Pand 12169871 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000980/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
