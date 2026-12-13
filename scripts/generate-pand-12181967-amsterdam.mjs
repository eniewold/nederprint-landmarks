// Pand 12181967 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181967",
  origin: [122080.89,486361.64],
  groundHeight: 43.749,
  groundSamplePoints: [[-0.87,2.881],[0.498,3.296],[-2.238,2.467],[-1.174,3.886]],
  groundNapM: 0.759,
  parts: [
  {
    vertices: [
      [3.221,-0.767,-0.55],
      [-2.25,-2.423,-0.55],
      [-3.215,0.762,-0.55],
      [2.256,2.418,-0.55],
      [-2.25,-2.423,3.748],
      [3.221,-0.767,3.757],
      [2.256,2.418,3.777],
      [-3.215,0.762,3.768],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[2.257,2.418],[-3.214,0.761]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.09,0.611]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.249,-2.424],[3.222,-0.767]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.07,0.611]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181967-amsterdam",
  name: "Pand 12181967 (Amsterdam)",
  description: "Pand 12181967 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
