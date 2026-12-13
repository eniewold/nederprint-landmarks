// Pand 12181766 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181766",
  origin: [122034.66,486630.71],
  groundHeight: 43.88,
  groundSamplePoints: [[3.429,-0.428],[2.778,1.713],[4.08,-2.568],[4.433,-0.122]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [2.306,-5.457,-0.55],
      [0.777,-0.431,-0.55],
      [-2.406,-1.399,-0.55],
      [-3.483,2.136,-0.55],
      [0.836,3.448,-0.55],
      [3.439,-5.112,-0.55],
      [0.777,-0.431,3.252],
      [2.306,-5.457,3.203],
      [3.439,-5.112,3.186],
      [-2.406,-1.399,3.301],
      [0.836,3.448,3.27],
      [-3.483,2.136,3.336],
    ],
    faces: [
      [1,2,3],
      [1,5,0],
      [1,3,4],
      [5,1,4],
      [7,1,0],
      [1,7,6],
      [8,0,5],
      [0,8,7],
      [6,2,1],
      [2,6,9],
      [4,10,8],
      [8,5,4],
      [3,11,10],
      [10,4,3],
      [9,3,2],
      [3,9,11],
      [7,8,6],
      [11,9,6],
      [10,6,8],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.439,-5.101],[0.835,3.46]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.53,0.534]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.835,3.46],[-3.483,2.147]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.6,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.777,-0.42],[2.306,-5.446]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.53,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.407,-1.388],[0.777,-0.42]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181766-amsterdam",
  name: "Pand 12181766 (Amsterdam)",
  description: "Pand 12181766 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
