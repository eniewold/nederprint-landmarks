// Rapenburg 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182734",
  origin: [122341.56,487221.49],
  groundHeight: 44.933,
  groundSamplePoints: [[4.742,5.608],[3.722,6.48],[5.762,4.736],[5.424,6.406]],
  groundNapM: 1.943,
  parts: [
  {
    vertices: [
      [4.027,0.535,-0.55],
      [-1.8,-6.34,-0.55],
      [-5.91,-2.815,-0.55],
      [1.825,6.311,-0.55],
      [5.904,2.823,-0.55],
      [-3.718,-4.696,-0.55],
      [4.096,4.37,-0.55],
      [4.027,0.535,8.569],
      [5.904,2.823,8.681],
      [4.096,4.37,12.404],
      [-5.91,-2.815,8.083],
      [-3.718,-4.696,12.405],
      [1.825,6.311,7.934],
      [-1.8,-6.34,8.453],
    ],
    faces: [
      [5,0,1],
      [3,0,2],
      [0,3,6],
      [0,6,4],
      [2,0,5],
      [4,8,7],
      [7,0,4],
      [6,9,8],
      [8,4,6],
      [10,2,5],
      [5,11,10],
      [3,12,6],
      [9,6,12],
      [12,3,2],
      [2,10,12],
      [0,7,13],
      [13,1,0],
      [13,5,1],
      [5,13,11],
      [9,10,11],
      [10,9,12],
      [8,9,7],
      [13,7,11],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.91,-2.801],[-1.801,-6.326]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.28,0.585],[4.36,6.03,0.58],[6.93,8.6,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.24,
    sill: true,
    ledge: 3.8,
    top: {"center":2.71,"width":4.33,"peak":12.12,"eave":9.09,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.904,2.838],[1.825,6.326]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.37,0.581],[4.45,6.18,0.58],[7.08,8.82,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-13-amsterdam",
  name: "Rapenburg 13 (Amsterdam)",
  description: "Rapenburg 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
