// Pand 12179216 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179216",
  origin: [121428.34,486170.34],
  groundHeight: 43.748,
  groundSamplePoints: [[-0.82,-3.565],[-2.189,-3.251],[0.55,-3.878],[-1.054,-4.589]],
  groundNapM: 0.758,
  parts: [
  {
    vertices: [
      [-2.226,2.887,-0.55],
      [3.249,1.634,-0.55],
      [2.219,-2.863,-0.55],
      [-3.258,-1.61,-0.55],
      [3.249,1.634,3.019],
      [-2.226,2.887,2.985],
      [2.219,-2.863,5.019],
      [-3.258,-1.61,4.985],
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
    line: [[-3.257,-1.622],[2.22,-2.876]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.21,0.603]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.22,-2.876],[3.249,1.621]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.249,1.621],[-2.226,2.874]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179216-amsterdam",
  name: "Pand 12179216 (Amsterdam)",
  description: "Pand 12179216 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
