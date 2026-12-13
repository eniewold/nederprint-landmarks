// Pand 12174574 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174574",
  origin: [120736.22,486564.48],
  groundHeight: 43.967,
  groundSamplePoints: [[-2.883,-2.734],[-1.989,-3.705],[-3.778,-1.764],[-3.656,-3.446]],
  groundNapM: 0.977,
  parts: [
  {
    vertices: [
      [-3.679,0.108,-0.55],
      [0.094,3.755,-0.55],
      [3.675,-0.125,-0.55],
      [-0.102,-3.777,-0.55],
      [0.094,3.755,2.997],
      [-3.679,0.108,2.98],
      [3.675,-0.125,2.962],
      [-0.102,-3.777,2.945],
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
    line: [[-3.679,0.122],[-0.102,-3.762]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.573]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.675,-0.11],[0.094,3.769]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.29,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174574-amsterdam",
  name: "Pand 12174574 (Amsterdam)",
  description: "Pand 12174574 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
