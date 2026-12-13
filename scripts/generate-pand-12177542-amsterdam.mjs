// Pand 12177542 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177542",
  origin: [120960.46,487945.44],
  groundHeight: 43.832,
  groundSamplePoints: [[2.295,-1.312],[1.724,-2.314],[2.865,-0.309],[3.207,-1.831]],
  groundNapM: 0.842,
  parts: [
  {
    vertices: [
      [0.015,2.651,-0.55],
      [2.262,1.373,-0.55],
      [-0.02,-2.636,-0.55],
      [-2.268,-1.356,-0.55],
      [2.262,1.373,3.502],
      [0.015,2.651,3.413],
      [-0.02,-2.636,3.343],
      [-2.268,-1.356,3.254],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.02,-2.648],[2.263,1.361]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.015,2.64],[-2.267,-1.369]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177542-amsterdam",
  name: "Pand 12177542 (Amsterdam)",
  description: "Pand 12177542 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
