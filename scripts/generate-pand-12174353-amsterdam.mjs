// Pand 12174353 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174353",
  origin: [120361.11,487031.31],
  groundHeight: 43.549,
  groundSamplePoints: [[-3.466,-1.608],[-2.335,-3.857],[-4.596,0.641],[-4.404,-2.08]],
  groundNapM: 0.559,
  parts: [
  {
    vertices: [
      [4.529,-3.506,-0.55],
      [0.003,-5.512,-0.55],
      [-4.521,3.484,-0.55],
      [0.005,5.492,-0.55],
      [0.003,-5.512,2.753],
      [4.529,-3.506,2.788],
      [0.005,5.492,2.784],
      [-4.521,3.484,2.748],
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
    line: [[-4.521,3.496],[0.002,-5.5]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.07,0.591]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.529,-3.493],[0.005,5.503]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.1,0.591]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174353-amsterdam",
  name: "Pand 12174353 (Amsterdam)",
  description: "Pand 12174353 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
