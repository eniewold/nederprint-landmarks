// Pand 12176866 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176866",
  origin: [120666.73,488385.77],
  groundHeight: 43.585,
  groundSamplePoints: [[-0.897,3.821],[0.326,4.11],[-2.12,3.532],[-1.139,4.843]],
  groundNapM: 0.595,
  parts: [
  {
    vertices: [
      [-3.014,1.86,-0.55],
      [-2.659,1.94,-0.55],
      [-2.674,2.024,-0.55],
      [1.859,3.096,-0.55],
      [3.043,-1.916,-0.55],
      [-1.85,-3.071,-0.55],
      [3.043,-1.916,3.85],
      [1.859,3.096,3.74],
      [-2.674,2.024,3.583],
      [-2.659,1.94,3.585],
      [-3.014,1.86,3.573],
      [-1.85,-3.071,3.681],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [3,7,4],
      [6,4,7],
      [2,8,3],
      [7,3,8],
      [8,2,1],
      [1,9,8],
      [10,0,5],
      [5,11,10],
      [11,5,4],
      [4,6,11],
      [0,10,1],
      [9,1,10],
      [7,8,9],
      [11,6,9],
      [9,10,11],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.859,3.085],[-3.033,1.929]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.94,0.547]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.043,-1.927],[1.859,3.085]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.07,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.033,1.929],[-1.85,-3.082]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176866-amsterdam",
  name: "Pand 12176866 (Amsterdam)",
  description: "Pand 12176866 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_002544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
