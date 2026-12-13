// Pand 12180230 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180230",
  origin: [121463.97,486361.39],
  groundHeight: 43.515,
  groundSamplePoints: [[0.632,2.716],[1.399,2.54],[-0.135,2.892],[0.867,3.739]],
  groundNapM: 0.525,
  parts: [
  {
    vertices: [
      [1.864,1.061,-0.55],
      [1.177,-1.732,-0.55],
      [-1.849,-1.038,-0.55],
      [-1.204,1.764,-0.55],
      [1.177,-1.732,2.946],
      [1.864,1.061,2.872],
      [-1.204,1.764,3.35],
      [-1.849,-1.038,3.418],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.864,1.048],[-1.204,1.752]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.848,-1.05],[1.178,-1.744]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180230-amsterdam",
  name: "Pand 12180230 (Amsterdam)",
  description: "Pand 12180230 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
