// Pand 12181395 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181395",
  origin: [122802.88,486218.6],
  groundHeight: 42.92,
  groundSamplePoints: [[-0.982,3.133],[-2.525,2.651],[0.561,3.615],[-1.295,4.135]],
  groundNapM: -0.07,
  parts: [
  {
    vertices: [
      [-3.668,0.881,-0.55],
      [2.504,2.808,-0.55],
      [3.655,-0.879,-0.55],
      [-2.517,-2.808,-0.55],
      [2.504,2.808,3.184],
      [-3.668,0.881,3.192],
      [3.655,-0.879,2.728],
      [-2.517,-2.808,2.736],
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
    line: [[2.506,2.808],[-3.666,0.881]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.515,-2.807],[3.657,-0.879]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.11,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181395-amsterdam",
  name: "Pand 12181395 (Amsterdam)",
  description: "Pand 12181395 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002541/pano_0003_000437/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
