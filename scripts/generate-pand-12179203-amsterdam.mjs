// Pand 12179203 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179203",
  origin: [121357.94,486071.57],
  groundHeight: 44.119,
  groundSamplePoints: [[0.665,2.984],[1.687,2.756],[-0.356,3.212],[0.894,4.009]],
  groundNapM: 1.129,
  parts: [
  {
    vertices: [
      [1.671,-2.115,-0.55],
      [-2.415,-1.205,-0.55],
      [-1.671,2.135,-0.55],
      [2.413,1.224,-0.55],
      [-2.415,-1.205,7.201],
      [1.671,-2.115,7.112],
      [2.413,1.224,3.27],
      [-1.671,2.135,3.357],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.414,1.211],[-1.671,2.122]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.22,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.415,-1.219],[1.671,-2.128]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.62,0.72],[4.7,6.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179203-amsterdam",
  name: "Pand 12179203 (Amsterdam)",
  description: "Pand 12179203 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
