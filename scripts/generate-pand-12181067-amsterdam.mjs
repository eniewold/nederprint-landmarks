// Pand 12181067 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181067",
  origin: [123014.8,487535.0],
  groundHeight: 44.419,
  groundSamplePoints: [[2.901,2.926],[4.38,1.474],[1.422,4.378],[3.637,3.675]],
  groundNapM: 1.429,
  parts: [
  {
    vertices: [
      [-1.001,4.875,-0.55],
      [4.915,-0.932,-0.55],
      [1.0,-4.857,-0.55],
      [-4.918,0.948,-0.55],
      [4.915,-0.932,2.84],
      [-1.001,4.875,2.83],
      [1.0,-4.857,2.863],
      [-4.918,0.948,2.852],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[4.914,-0.941],[-1.003,4.866]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.15,0.619]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.919,0.939],[0.999,-4.867]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.17,0.619]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.003,4.866],[-4.919,0.939]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.597]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.999,-4.867],[4.914,-0.941]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.597]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181067-amsterdam",
  name: "Pand 12181067 (Amsterdam)",
  description: "Pand 12181067 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
