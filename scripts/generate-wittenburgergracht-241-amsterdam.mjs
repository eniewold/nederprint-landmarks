// Wittenburgergracht 241 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180563",
  origin: [123187.16,486974.86],
  groundHeight: 44.51,
  groundSamplePoints: [[-3.008,1.801],[-1.91,3.646],[-4.107,-0.044],[-3.91,2.338]],
  groundNapM: 1.52,
  parts: [
  {
    vertices: [
      [-3.811,-2.48,-0.55],
      [-3.95,-2.41,-0.55],
      [0.349,4.811,-0.55],
      [4.042,2.61,-0.55],
      [-0.334,-4.782,-0.55],
      [-3.91,-2.649,-0.55],
      [-0.334,-4.782,6.345],
      [4.042,2.61,6.061],
      [-3.95,-2.41,6.299],
      [-3.811,-2.48,6.3],
      [0.349,4.811,6.022],
      [-3.91,-2.649,6.307],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [3,7,4],
      [6,4,7],
      [8,1,0],
      [0,9,8],
      [10,2,1],
      [1,8,10],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [9,0,5],
      [5,11,9],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.349,4.8],[-4.045,-2.58]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.74,0.512],[3.93,5.4,0.512]],
    depth: 0.41,
    arch: 0,
    crown: 6.04,
    sill: false,
    ledge: 3.26,
  },
  {
    line: [[-0.335,-4.792],[4.042,2.6]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.76,0.512],[3.95,5.43,0.512]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.042,2.6],[0.349,4.8]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72],[3.92,5.37,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.045,-2.58],[-0.335,-4.792]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.86,0.72],[4.05,5.63,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wittenburgergracht-241-amsterdam",
  name: "Wittenburgergracht 241 (Amsterdam)",
  description: "Wittenburgergracht 241 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004927?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
