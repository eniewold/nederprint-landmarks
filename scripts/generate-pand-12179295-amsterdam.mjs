// Pand 12179295 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179295",
  origin: [121402.56,486174.9],
  groundHeight: 43.904,
  groundSamplePoints: [[-0.964,-4.229],[2.907,-5.116],[-4.835,-3.343],[-1.198,-5.253]],
  groundNapM: 0.914,
  parts: [
  {
    vertices: [
      [7.08,-4.674,-0.55],
      [-8.406,-1.128,-0.55],
      [-7.07,4.702,-0.55],
      [8.414,1.154,-0.55],
      [7.815,-1.463,-0.55],
      [-7.637,2.226,-0.55],
      [-7.637,2.226,4.245],
      [-8.406,-1.128,2.596],
      [-7.07,4.702,3.083],
      [8.414,1.154,2.978],
      [7.815,-1.463,4.206],
      [7.08,-4.674,2.627],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.405,-1.14],[7.08,-4.687]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.17,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[8.415,1.142],[-7.07,4.689]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,2.56,0.562]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-7.07,4.689],[-8.405,-1.14]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.631]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179295-amsterdam",
  name: "Pand 12179295 (Amsterdam)",
  description: "Pand 12179295 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
