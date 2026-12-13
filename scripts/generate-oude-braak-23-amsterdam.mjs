// Oude Braak 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180295",
  origin: [121513.62,487763.83],
  groundHeight: 43.639,
  groundSamplePoints: [[1.216,5.923],[2.335,5.689],[0.096,6.157],[1.43,6.951]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [1.356,-5.052,-0.55],
      [-3.21,-4.125,-0.55],
      [-1.3,5.056,-0.55],
      [3.179,4.118,-0.55],
      [-0.472,-4.681,-0.55],
      [-1.104,-4.552,-0.55],
      [0.314,4.717,-0.55],
      [1.746,4.418,-0.55],
      [-1.104,-4.552,13.949],
      [-0.472,-4.681,13.883],
      [-3.21,-4.125,10.609],
      [1.356,-5.052,11.255],
      [3.179,4.118,11.119],
      [-1.3,5.056,10.768],
      [1.746,4.418,13.181],
      [0.314,4.717,13.33],
    ],
    faces: [
      [6,5,1],
      [1,2,6],
      [0,7,3],
      [7,0,4],
      [7,5,6],
      [5,7,4],
      [9,5,4],
      [5,9,8],
      [10,1,5],
      [5,8,10],
      [3,12,0],
      [11,0,12],
      [10,2,1],
      [2,10,13],
      [7,14,12],
      [12,3,7],
      [6,15,14],
      [14,7,6],
      [2,13,6],
      [15,6,13],
      [11,4,0],
      [4,11,9],
      [8,9,14],
      [14,15,8],
      [15,13,10],
      [10,8,15],
      [12,14,9],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.179,4.134],[-1.3,5.07]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.7,0.65],[6.71,8.44,0.65],[9.45,11.19,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.83,
    sill: false,
    ledge: 3.29,
  },
  {
    line: [[-3.21,-4.11],[1.356,-5.037]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.8,0.72],[3.99,5.76,0.65],[6.77,8.53,0.65],[9.54,11.3,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-braak-23-amsterdam",
  name: "Oude Braak 23 (Amsterdam)",
  description: "Oude Braak 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004758?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
