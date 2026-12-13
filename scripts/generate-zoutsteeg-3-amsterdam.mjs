// Zoutsteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179220",
  origin: [121403.05,487473.37],
  groundHeight: 44.435,
  groundSamplePoints: [[1.692,4.801],[0.786,5.101],[2.598,4.501],[2.022,5.797]],
  groundNapM: 1.445,
  parts: [
  {
    vertices: [
      [-0.544,4.106,-0.55],
      [3.081,2.905,-0.55],
      [0.827,-4.024,-0.55],
      [-3.266,-2.802,-0.55],
      [3.081,2.905,9.381],
      [-0.544,4.106,9.426],
      [0.827,-4.024,9.51],
      [-3.266,-2.802,9.562],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.08,2.919],[-0.544,4.119]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.11,0.58],[7.01,8.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.36,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutsteeg-3-amsterdam",
  name: "Zoutsteeg 3 (Amsterdam)",
  description: "Zoutsteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005575?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
