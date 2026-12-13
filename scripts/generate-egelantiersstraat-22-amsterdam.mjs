// Egelantiersstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169269",
  origin: [120753.94,487829.04],
  groundHeight: 43.424,
  groundSamplePoints: [[1.327,-3.445],[-0.928,-4.332],[3.582,-2.558],[1.712,-4.422]],
  groundNapM: 0.434,
  parts: [
  {
    vertices: [
      [5.297,-0.277,-0.55],
      [-3.827,-3.571,-0.55],
      [-5.388,0.397,-0.55],
      [3.732,3.984,-0.55],
      [4.531,1.808,-0.55],
      [-4.655,-1.467,-0.55],
      [4.531,1.808,8.323],
      [3.732,3.984,5.074],
      [-5.388,0.397,5.495],
      [-4.655,-1.467,8.299],
      [-3.827,-3.571,5.093],
      [5.297,-0.277,5.172],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [10,6,9],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.677,-3.963],[5.343,-0.415]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.37,0.68],[3.54,4.64,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.28,
    sill: false,
    ledge: 2.89,
  },
  {
    line: [[3.731,3.977],[-5.39,0.389]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.65,0.684],[3.84,5.21,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.343,-0.415],[3.731,3.977]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.61,0.72],[3.8,5.14,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-22-amsterdam",
  name: "Egelantiersstraat 22 (Amsterdam)",
  description: "Egelantiersstraat 22 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
