// Egelantiersgracht 131 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169968",
  origin: [120476.28,487628.69],
  groundHeight: 43.064,
  groundSamplePoints: [[-3.488,-1.554],[-3.095,-2.626],[-3.881,-0.482],[-4.474,-1.916]],
  groundNapM: 0.074,
  parts: [
  {
    vertices: [
      [-3.003,1.046,-0.55],
      [1.852,2.828,-0.55],
      [2.994,-0.49,-0.55],
      [-1.43,-3.242,-0.55],
      [1.184,-1.615,-0.55],
      [-0.14,2.096,-0.55],
      [-0.14,2.096,11.373],
      [-3.003,1.046,6.172],
      [1.852,2.828,7.798],
      [2.994,-0.49,7.968],
      [-1.43,-3.242,6.376],
      [1.184,-1.615,11.488],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [7,0,3],
      [3,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [7,11,6],
      [11,7,10],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.007,1.055],[-1.434,-3.233]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.78,0.72],[4.86,6.44,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.08,
    sill: true,
    ledge: 4.3,
  },
  {
    line: [[2.99,-0.48],[1.849,2.837]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.64,0.72],[5.72,8.05,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-131-amsterdam",
  name: "Egelantiersgracht 131 (Amsterdam)",
  description: "Egelantiersgracht 131 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
