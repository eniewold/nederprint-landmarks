// Pand 12174073 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174073",
  origin: [120440.41,488107.85],
  groundHeight: 43.327,
  groundSamplePoints: [[1.567,4.015],[2.823,3.533],[0.311,4.497],[1.943,4.996]],
  groundNapM: 0.337,
  parts: [
  {
    vertices: [
      [-1.43,3.721,-0.55],
      [3.596,1.792,-0.55],
      [1.388,-3.719,-0.55],
      [-3.557,-1.822,-0.55],
      [3.596,1.792,3.23],
      [-1.43,3.721,3.245],
      [1.388,-3.719,3.21],
      [-3.557,-1.822,3.224],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[3.596,1.791],[-1.429,3.719]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.582]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.556,-1.823],[1.389,-3.72]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.53,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174073-amsterdam",
  name: "Pand 12174073 (Amsterdam)",
  description: "Pand 12174073 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
