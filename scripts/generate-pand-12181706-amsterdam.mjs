// Pand 12181706 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181706",
  origin: [122381.72,486072.62],
  groundHeight: 43.147,
  groundSamplePoints: [[1.149,-3.422],[3.115,-2.769],[-0.816,-4.075],[1.481,-4.418]],
  groundNapM: 0.157,
  parts: [
  {
    vertices: [
      [4.65,-0.831,-0.55],
      [-3.211,-3.444,-0.55],
      [-4.683,0.823,-0.55],
      [3.225,3.453,-0.55],
      [-3.211,-3.444,2.723],
      [4.65,-0.831,2.806],
      [3.225,3.453,2.775],
      [-4.683,0.823,2.691],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.207,-3.448],[4.654,-0.834]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.06,0.619]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.68,0.82],[-3.207,-3.448]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.654,-0.834],[3.229,3.45]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181706-amsterdam",
  name: "Pand 12181706 (Amsterdam)",
  description: "Pand 12181706 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
