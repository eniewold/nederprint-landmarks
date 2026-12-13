// Rapenburg 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170631",
  origin: [122448.19,487155.52],
  groundHeight: 44.528,
  groundSamplePoints: [[-2.923,-3.43],[-3.728,-2.745],[-2.117,-4.116],[-3.603,-4.23]],
  groundNapM: 1.538,
  parts: [
  {
    vertices: [
      [0.403,3.725,-0.55],
      [3.678,1.046,-0.55],
      [-0.437,-3.787,-0.55],
      [-3.658,-1.046,-0.55],
      [3.678,1.046,8.648],
      [0.403,3.725,8.611],
      [-0.437,-3.787,8.624],
      [-3.658,-1.046,8.587],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-3.658,-1.031],[-0.437,-3.773]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.37,0.65],[6.38,7.92,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.56,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-77-amsterdam",
  name: "Rapenburg 77 (Amsterdam)",
  description: "Rapenburg 77 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
