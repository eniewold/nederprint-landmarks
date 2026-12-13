// Pand 12181396 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181396",
  origin: [122809.05,486220.53],
  groundHeight: 42.944,
  groundSamplePoints: [[-0.981,3.13],[-2.524,2.648],[0.562,3.612],[-1.294,4.132]],
  groundNapM: -0.046,
  parts: [
  {
    vertices: [
      [-3.666,0.878,-0.55],
      [2.505,2.804,-0.55],
      [3.656,-0.882,-0.55],
      [-2.515,-2.809,-0.55],
      [2.505,2.804,3.189],
      [-3.666,0.878,3.181],
      [3.656,-0.882,2.737],
      [-2.515,-2.809,2.73],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.507,2.805],[-3.664,0.878]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.513,-2.809],[3.658,-0.882]],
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
  slug: "pand-12181396-amsterdam",
  name: "Pand 12181396 (Amsterdam)",
  description: "Pand 12181396 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00085/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
