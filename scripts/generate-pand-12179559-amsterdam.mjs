// Pand 12179559 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179559",
  origin: [121363.95,488073.65],
  groundHeight: 43.471,
  groundSamplePoints: [[3.749,-2.163],[4.49,-0.966],[3.009,-3.36],[4.642,-2.716]],
  groundNapM: 0.481,
  parts: [
  {
    vertices: [
      [1.12,-3.851,-0.55],
      [0.704,-3.628,-0.55],
      [-4.137,-0.875,-0.55],
      [-1.013,3.82,-0.55],
      [4.083,0.935,-0.55],
      [0.704,-3.628,8.679],
      [1.12,-3.851,8.681],
      [4.083,0.935,8.638],
      [-4.137,-0.875,8.653],
      [-1.013,3.82,8.611],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [4,7,0],
      [6,0,7],
      [8,2,1],
      [1,5,8],
      [9,3,2],
      [2,8,9],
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
    line: [[1.12,-3.846],[4.083,0.941]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.6,0.604],[5.68,7.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.013,3.825],[-4.137,-0.87]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.59,0.605],[5.67,7.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179559-amsterdam",
  name: "Pand 12179559 (Amsterdam)",
  description: "Pand 12179559 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
