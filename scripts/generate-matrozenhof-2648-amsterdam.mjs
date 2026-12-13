// Matrozenhof 26–48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164983",
  origin: [122894.18,486957.53],
  groundHeight: 45.913,
  groundSamplePoints: [[-5.88,3.487],[-7.709,0.402],[-4.051,6.572],[-6.783,4.022]],
  groundNapM: 2.923,
  parts: [
  {
    vertices: [
      [7.29,-0.513,-0.55],
      [3.949,-6.15,-0.55],
      [2.145,-5.081,-0.55],
      [0.163,-8.424,-0.55],
      [-8.376,-3.36,-0.55],
      [-1.06,8.978,-0.55],
      [7.475,3.916,-0.55],
      [5.484,0.556,-0.55],
      [-8.376,-3.36,15.449],
      [0.163,-8.424,15.496],
      [2.145,-5.081,15.498],
      [5.484,0.556,15.502],
      [7.475,3.916,15.504],
      [7.29,-0.513,15.511],
      [-1.06,8.978,15.457],
      [3.949,-6.15,15.508],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [7,2,4],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [6,12,11],
      [11,7,6],
      [7,11,0],
      [13,0,11],
      [8,5,4],
      [5,8,14],
      [5,14,6],
      [12,6,14],
      [10,2,1],
      [1,15,10],
      [0,13,15],
      [15,1,0],
      [8,9,10],
      [12,14,11],
      [15,13,11],
      [8,11,14],
      [10,15,11],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.061,8.968],[-8.377,-3.371]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.92,0.651],[4.11,6.02,0.65],[7.03,8.94,0.65],[9.95,11.85,0.65],[12.86,14.77,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.41,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[3.947,-6.16],[7.288,-0.523]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.669],[4.12,6.04,0.65],[7.05,8.97,0.65],[9.98,11.9,0.65],[12.91,14.83,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.162,-8.434],[7.474,3.906]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.93,0.651],[4.12,6.03,0.65],[7.04,8.96,0.65],[9.97,11.89,0.65],[12.9,14.82,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "matrozenhof-2648-amsterdam",
  name: "Matrozenhof 26–48 (Amsterdam)",
  description: "Matrozenhof 26–48 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005661?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
