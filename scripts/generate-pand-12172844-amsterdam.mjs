// Pand 12172844 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172844",
  origin: [120815.64,488617.83],
  groundHeight: 45.387,
  groundSamplePoints: [[-3.985,1.321],[-2.019,1.887],[-3.218,0.604],[-0.819,3.17]],
  groundNapM: 2.397,
  parts: [
  {
    vertices: [
      [-3.431,-1.598,-0.55],
      [1.368,3.535,-0.55],
      [3.424,1.611,-0.55],
      [-1.375,-3.52,-0.55],
      [1.368,3.535,3.155],
      [-3.431,-1.598,3.08],
      [3.424,1.611,2.468],
      [-1.375,-3.52,2.393],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.367,3.531],[-3.432,-1.601]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.35,0.541]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.376,-3.524],[3.423,1.608]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.85,0.541]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172844-amsterdam",
  name: "Pand 12172844 (Amsterdam)",
  description: "Pand 12172844 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000742/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
