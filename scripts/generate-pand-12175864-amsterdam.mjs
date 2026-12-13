// Pand 12175864 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175864",
  origin: [121129.51,488574.19],
  groundHeight: 44.582,
  groundSamplePoints: [[-3.189,0.263],[-3.245,-0.402],[-3.133,0.927],[-4.235,0.351]],
  groundNapM: 1.592,
  parts: [
  {
    vertices: [
      [1.952,1.161,-0.55],
      [1.728,-1.495,-0.55],
      [-1.958,-1.188,-0.55],
      [-1.735,1.471,-0.55],
      [1.728,-1.495,3.081],
      [1.952,1.161,3.159],
      [-1.735,1.471,2.738],
      [-1.958,-1.188,2.66],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.732,1.479],[-1.955,-1.179]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.955,1.17],[-1.732,1.479]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175864-amsterdam",
  name: "Pand 12175864 (Amsterdam)",
  description: "Pand 12175864 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
