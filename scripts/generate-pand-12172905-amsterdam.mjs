// Pand 12172905 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172905",
  origin: [120876.24,486185.62],
  groundHeight: 43.504,
  groundSamplePoints: [[-2.478,-2.186],[-1.343,-3.485],[-3.612,-0.886],[-3.269,-2.876]],
  groundNapM: 0.514,
  parts: [
  {
    vertices: [
      [-3.73,1.296,-0.55],
      [-0.81,3.883,-0.55],
      [3.727,-1.317,-0.55],
      [0.807,-3.903,-0.55],
      [-0.81,3.883,3.22],
      [-3.73,1.296,3.142],
      [3.727,-1.317,3.024],
      [0.807,-3.903,2.946],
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
    line: [[-3.729,1.301],[0.808,-3.897]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.31,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.728,-1.31],[-0.81,3.888]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.37,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172905-amsterdam",
  name: "Pand 12172905 (Amsterdam)",
  description: "Pand 12172905 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
