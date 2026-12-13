// Pand 12174771 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174771",
  origin: [120697.83,486826.91],
  groundHeight: 43.589,
  groundSamplePoints: [[0.157,2.17],[1.616,2.059],[-1.301,2.28],[0.237,3.217]],
  groundNapM: 0.599,
  parts: [
  {
    vertices: [
      [-2.969,-0.617,-0.55],
      [-2.861,1.03,-0.55],
      [2.973,0.586,-0.55],
      [2.864,-1.061,-0.55],
      [-2.861,1.03,2.853],
      [-2.969,-0.617,2.911],
      [2.973,0.586,2.633],
      [2.864,-1.061,2.691],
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
    line: [[2.972,0.602],[-2.862,1.045]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.01,0.622]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.97,-0.602],[2.864,-1.045]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.622]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174771-amsterdam",
  name: "Pand 12174771 (Amsterdam)",
  description: "Pand 12174771 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
