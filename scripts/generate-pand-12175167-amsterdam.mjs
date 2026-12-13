// Pand 12175167 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175167",
  origin: [121345.67,486392.67],
  groundHeight: 44.208,
  groundSamplePoints: [[3.249,-0.748],[2.723,-3.025],[3.775,1.528],[4.272,-0.985]],
  groundNapM: 1.218,
  parts: [
  {
    vertices: [
      [-0.884,5.001,-0.55],
      [2.987,4.115,-0.55],
      [0.882,-4.992,-0.55],
      [-2.969,-4.111,-0.55],
      [2.987,4.115,2.914],
      [-0.884,5.001,2.87],
      [0.882,-4.992,3.043],
      [-2.969,-4.111,2.999],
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
    line: [[0.882,-4.998],[2.986,4.109]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.25,0.556]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.885,4.995],[-2.97,-4.117]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.22,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.986,4.109],[-0.885,4.995]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.97,-4.117],[0.882,-4.998]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.33,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175167-amsterdam",
  name: "Pand 12175167 (Amsterdam)",
  description: "Pand 12175167 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
