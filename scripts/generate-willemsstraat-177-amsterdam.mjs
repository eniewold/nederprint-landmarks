// Willemsstraat 177 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172957",
  origin: [120570.95,488197.44],
  groundHeight: 43.562,
  groundSamplePoints: [[0.734,-3.182],[1.615,-2.978],[-0.148,-3.386],[0.97,-4.205]],
  groundNapM: 0.572,
  parts: [
  {
    vertices: [
      [-2.197,1.458,-0.55],
      [1.329,2.274,-0.55],
      [2.192,-1.458,-0.55],
      [-1.335,-2.274,-0.55],
      [1.329,2.274,4.784],
      [-2.197,1.458,4.868],
      [2.192,-1.458,4.922],
      [-1.335,-2.274,5.006],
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
    line: [[-1.334,-2.275],[2.193,-1.459]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.17,0.72],[3.15,4.25,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 4.89,
    sill: false,
    ledge: 2.69,
  },
  {
    line: [[-2.197,1.457],[-1.334,-2.275]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.21,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-177-amsterdam",
  name: "Willemsstraat 177 (Amsterdam)",
  description: "Willemsstraat 177 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
