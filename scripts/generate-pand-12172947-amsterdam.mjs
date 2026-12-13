// Pand 12172947 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172947",
  origin: [120798.7,488617.1],
  groundHeight: 45.346,
  groundSamplePoints: [[2.138,2.27],[2.875,1.568],[1.402,2.972],[2.863,3.03]],
  groundNapM: 2.356,
  parts: [
  {
    vertices: [
      [-2.685,0.1,-0.55],
      [-0.264,2.7,-0.55],
      [2.681,-0.107,-0.55],
      [0.289,-2.697,-0.55],
      [-0.264,2.7,3.07],
      [-2.685,0.1,3.411],
      [2.681,-0.107,3.051],
      [0.289,-2.697,3.389],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.68,-0.111],[-0.266,2.697]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.43,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.266,2.697],[-2.686,0.096]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.686,0.096],[0.288,-2.701]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172947-amsterdam",
  name: "Pand 12172947 (Amsterdam)",
  description: "Pand 12172947 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
