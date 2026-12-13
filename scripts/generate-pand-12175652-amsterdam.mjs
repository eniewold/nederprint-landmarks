// Pand 12175652 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175652",
  origin: [121177.63,486278.06],
  groundHeight: 43.816,
  groundSamplePoints: [[0.811,3.512],[-0.37,3.789],[1.991,3.236],[1.05,4.535]],
  groundNapM: 0.826,
  parts: [
  {
    vertices: [
      [1.854,-2.728,-0.55],
      [-2.868,-1.622,-0.55],
      [-1.858,2.763,-0.55],
      [2.864,1.658,-0.55],
      [-2.868,-1.622,3.261],
      [1.854,-2.728,3.31],
      [2.864,1.658,3.19],
      [-1.858,2.763,3.14],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.864,1.645],[-1.858,2.751]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.526]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.868,-1.635],[1.854,-2.741]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.526]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175652-amsterdam",
  name: "Pand 12175652 (Amsterdam)",
  description: "Pand 12175652 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000735/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
