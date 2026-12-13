// Pand 12178761 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178761",
  origin: [121631.37,486387.69],
  groundHeight: 43.94,
  groundSamplePoints: [[1.102,-3.477],[2.883,-2.914],[-0.678,-4.04],[1.419,-4.478]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [4.258,-1.063,-0.55],
      [-2.863,-3.314,-0.55],
      [-4.221,1.155,-0.55],
      [2.884,3.26,-0.55],
      [-2.863,-3.314,2.819],
      [4.258,-1.063,2.806],
      [2.884,3.26,2.765],
      [-4.221,1.155,2.777],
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
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.865,-3.315],[4.256,-1.064]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.13,0.572]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.882,3.259],[-4.223,1.154]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.09,0.568]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.223,1.154],[-2.865,-3.315]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178761-amsterdam",
  name: "Pand 12178761 (Amsterdam)",
  description: "Pand 12178761 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
