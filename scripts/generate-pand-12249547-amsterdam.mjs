// Pand 12249547 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249547",
  origin: [121435.28,486220.66],
  groundHeight: 43.881,
  groundSamplePoints: [[0.778,3.381],[-0.988,3.788],[2.544,2.974],[1.014,4.404]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [-3.058,2.892,-0.55],
      [4.007,1.263,-0.55],
      [3.051,-2.878,-0.55],
      [-4.014,-1.248,-0.55],
      [4.007,1.263,3.437],
      [-3.058,2.892,3.437],
      [3.051,-2.878,3.394],
      [-4.014,-1.248,3.394],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,7,3],
      [7,2,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.007,1.251],[-3.058,2.88]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.75,0.705]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.013,-1.261],[3.052,-2.89]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.705]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.058,2.88],[-4.013,-1.261]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.052,-2.89],[4.007,1.251]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12249547-amsterdam",
  name: "Pand 12249547 (Amsterdam)",
  description: "Pand 12249547 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
