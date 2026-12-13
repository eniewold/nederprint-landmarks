// Pand 12181459 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181459",
  origin: [122765.87,486207.03],
  groundHeight: 43.227,
  groundSamplePoints: [[0.954,-3.123],[2.497,-2.641],[-0.589,-3.605],[1.267,-4.125]],
  groundNapM: 0.237,
  parts: [
  {
    vertices: [
      [-3.615,0.863,-0.55],
      [2.485,2.816,-0.55],
      [3.636,-0.872,-0.55],
      [-2.537,-2.799,-0.55],
      [2.485,2.816,3.079],
      [-3.615,0.863,3.055],
      [3.636,-0.872,2.581],
      [-2.537,-2.799,2.562],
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
    line: [[-2.534,-2.798],[3.638,-0.871]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.487,2.816],[-3.613,0.863]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.35,0.66]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181459-amsterdam",
  name: "Pand 12181459 (Amsterdam)",
  description: "Pand 12181459 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
