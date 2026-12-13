// Pand 100092396 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092396",
  origin: [121208.28,486271.29],
  groundHeight: 43.745,
  groundSamplePoints: [[0.748,3.3],[2.115,2.997],[-0.618,3.604],[0.976,4.325]],
  groundNapM: 0.755,
  parts: [
  {
    vertices: [
      [2.279,-2.57,-0.55],
      [-3.19,-1.353,-0.55],
      [-2.277,2.602,-0.55],
      [3.189,1.387,-0.55],
      [2.279,-2.57,3.227],
      [3.189,1.387,3.141],
      [-2.277,2.602,3.18],
      [-3.19,-1.353,3.266],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.189,1.375],[-2.278,2.59]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.602]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.278,2.59],[-3.19,-1.366]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.52,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.19,-1.366],[2.278,-2.582]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.602]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092396-amsterdam",
  name: "Pand 100092396 (Amsterdam)",
  description: "Pand 100092396 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000742/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
