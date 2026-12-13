// Pand 12174127 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174127",
  origin: [120725.86,487038.11],
  groundHeight: 43.681,
  groundSamplePoints: [[1.899,-0.126],[1.856,-0.802],[1.942,0.551],[2.947,-0.193]],
  groundNapM: 0.691,
  parts: [
  {
    vertices: [
      [0.639,1.329,-0.55],
      [0.467,-1.376,-0.55],
      [-0.633,-1.306,-0.55],
      [-0.461,1.399,-0.55],
      [0.467,-1.376,2.7],
      [0.639,1.329,2.79],
      [-0.461,1.399,3.243],
      [-0.633,-1.306,3.153],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.465,-1.392],[0.638,1.313]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174127-amsterdam",
  name: "Pand 12174127 (Amsterdam)",
  description: "Pand 12174127 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
