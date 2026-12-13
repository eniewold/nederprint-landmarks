// Pand 12178094 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178094",
  origin: [121805.57,486275.12],
  groundHeight: 43.812,
  groundSamplePoints: [[-1.031,3.444],[0.791,3.994],[-2.854,2.894],[-1.335,4.449]],
  groundNapM: 0.822,
  parts: [
  {
    vertices: [
      [3.003,3.251,-0.55],
      [4.286,-1.027,-0.55],
      [-2.96,-3.268,-0.55],
      [-4.286,1.053,-0.55],
      [-3.334,-2.052,-0.55],
      [3.906,0.243,-0.55],
      [-2.96,-3.268,4.189],
      [4.286,-1.027,4.058],
      [3.906,0.243,5.839],
      [3.003,3.251,1.129],
      [-4.286,1.053,1.096],
      [-3.334,-2.052,5.898],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [4,1,2],
      [1,4,5],
      [7,2,1],
      [2,7,6],
      [5,8,7],
      [7,1,5],
      [3,10,0],
      [9,0,10],
      [10,3,4],
      [4,11,10],
      [6,4,2],
      [4,6,11],
      [0,9,5],
      [8,5,9],
      [8,6,7],
      [6,8,11],
      [10,11,9],
      [8,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.961,-3.269],[4.286,-1.027]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.12,0.579]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.286,-1.027],[3.003,3.251]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.34,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178094-amsterdam",
  name: "Pand 12178094 (Amsterdam)",
  description: "Pand 12178094 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
