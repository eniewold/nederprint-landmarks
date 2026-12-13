// Pand 12173717 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173717",
  origin: [120714.64,488110.97],
  groundHeight: 43.591,
  groundSamplePoints: [[0.556,-2.354],[-0.534,-2.61],[1.647,-2.099],[0.796,-3.377]],
  groundNapM: 0.601,
  parts: [
  {
    vertices: [
      [1.942,1.567,-0.55],
      [2.43,-0.517,-0.55],
      [-1.932,-1.539,-0.55],
      [-2.421,0.545,-0.55],
      [-1.932,-1.539,3.058],
      [2.43,-0.517,3.067],
      [-2.421,0.545,1.366],
      [1.942,1.567,1.369],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,2,1],
      [1,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.933,-1.551],[2.429,-0.529]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173717-amsterdam",
  name: "Pand 12173717 (Amsterdam)",
  description: "Pand 12173717 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
