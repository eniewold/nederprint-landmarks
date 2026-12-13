// Pand 12172159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172159",
  origin: [120802.02,486568.43],
  groundHeight: 43.916,
  groundSamplePoints: [[2.061,2.071],[3.437,0.687],[0.685,3.455],[2.806,2.812]],
  groundNapM: 0.926,
  parts: [
  {
    vertices: [
      [1.764,-3.873,-0.55],
      [-1.008,-1.263,-0.55],
      [-3.844,1.538,-0.55],
      [-1.647,3.874,-0.55],
      [3.856,-1.664,-0.55],
      [-1.008,-1.263,2.851],
      [1.764,-3.873,2.871],
      [3.856,-1.664,3.007],
      [-3.844,1.538,2.835],
      [-1.647,3.874,2.978],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [8,2,1],
      [1,5,8],
      [8,3,2],
      [3,8,9],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.856,-1.649],[-1.648,3.888]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.29,0.593]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.648,3.888],[-3.845,1.553]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172159-amsterdam",
  name: "Pand 12172159 (Amsterdam)",
  description: "Pand 12172159 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000641/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
