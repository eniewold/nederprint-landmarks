// Pand 12180750 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180750",
  origin: [123645.4,486878.21],
  groundHeight: 43.729,
  groundSamplePoints: [[-2.671,2.641],[-3.17,2.144],[-2.171,3.139],[-3.411,3.386]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [-2.718,0.7,-0.55],
      [-0.719,2.688,-0.55],
      [3.062,-1.112,-0.55],
      [2.705,-1.467,-0.55],
      [2.221,-0.98,-0.55],
      [0.579,-2.613,-0.55],
      [-0.719,2.688,2.461],
      [-2.718,0.7,2.465],
      [0.579,-2.613,2.421],
      [2.221,-0.98,2.418],
      [2.705,-1.467,2.411],
      [3.062,-1.112,2.411],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.719,2.679],[-2.718,0.69]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.718,0.69],[0.578,-2.623]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180750-amsterdam",
  name: "Pand 12180750 (Amsterdam)",
  description: "Pand 12180750 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
