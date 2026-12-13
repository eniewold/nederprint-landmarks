// Pand 12181963 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181963",
  origin: [122135.77,486377.88],
  groundHeight: 44.069,
  groundSamplePoints: [[-0.785,2.535],[0.592,2.959],[-2.162,2.111],[-1.094,3.539]],
  groundNapM: 1.079,
  parts: [
  {
    vertices: [
      [3.131,-0.4,-0.55],
      [-2.382,-2.072,-0.55],
      [-3.145,0.4,-0.55],
      [2.363,2.096,-0.55],
      [-2.382,-2.072,3.625],
      [3.131,-0.4,3.581],
      [2.363,2.096,2.553],
      [-3.145,0.4,2.607],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.366,2.093],[-3.141,0.397]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.615]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.379,-2.074],[3.134,-0.403]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.615]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181963-amsterdam",
  name: "Pand 12181963 (Amsterdam)",
  description: "Pand 12181963 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
