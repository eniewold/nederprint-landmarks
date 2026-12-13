// Pand 12179692 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179692",
  origin: [121474.36,486141.23],
  groundHeight: 43.492,
  groundSamplePoints: [[-2.58,0.588],[-2.357,1.563],[-2.804,-0.387],[-3.604,0.822]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [-1.711,-1.65,-0.55],
      [-0.818,2.249,-0.55],
      [1.717,1.667,-0.55],
      [0.824,-2.231,-0.55],
      [-0.818,2.249,3.193],
      [-1.711,-1.65,3.218],
      [1.717,1.667,3.063],
      [0.824,-2.231,3.088],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.818,2.236],[-1.711,-1.663]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.824,-2.244],[1.717,1.655]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179692-amsterdam",
  name: "Pand 12179692 (Amsterdam)",
  description: "Pand 12179692 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
