// Pand 12177433 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177433",
  origin: [120988.36,486377.56],
  groundHeight: 43.814,
  groundSamplePoints: [[2.681,2.767],[1.392,4.081],[3.97,1.453],[3.431,3.502]],
  groundNapM: 0.824,
  parts: [
  {
    vertices: [
      [-4.3,0.812,-0.55],
      [-0.861,4.445,-0.55],
      [4.295,-0.813,-0.55],
      [0.857,-4.446,-0.55],
      [-0.861,4.445,3.688],
      [-4.3,0.812,3.818],
      [4.295,-0.813,3.698],
      [0.857,-4.446,3.827],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[4.296,-0.807],[-0.861,4.45]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.02,0.565]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.3,0.817],[0.858,-4.441]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.13,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.858,-4.441],[4.296,-0.807]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.04,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.861,4.45],[-4.3,0.817]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.03,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177433-amsterdam",
  name: "Pand 12177433 (Amsterdam)",
  description: "Pand 12177433 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
