// Pand 12167739 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167739",
  origin: [121032.36,488051.39],
  groundHeight: 43.661,
  groundSamplePoints: [[-4.19,2.271],[-6.976,-2.559],[-1.404,7.102],[-5.1,2.796]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [2.551,11.27,-0.55],
      [8.586,7.842,-0.55],
      [-2.63,-11.218,-0.55],
      [-8.593,-8.052,-0.55],
      [8.586,7.842,4.018],
      [2.551,11.27,3.904],
      [-2.63,-11.218,4.061],
      [-8.593,-8.052,3.951],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.551,11.258],[-8.593,-8.064]],
    margin: 0.44,
    bays: 10,
    entrance: 0,
    storeys: [[0.53,3.24,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.88,
    sill: true,
    ledge: null,
  },
  {
    line: [[-2.63,-11.23],[8.587,7.831]],
    margin: 0.44,
    bays: 10,
    entrance: -1,
    storeys: [[0.53,3.34,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-8.593,-8.064],[-2.63,-11.23]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.29,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167739-amsterdam",
  name: "Pand 12167739 (Amsterdam)",
  description: "Pand 12167739 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 10 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
