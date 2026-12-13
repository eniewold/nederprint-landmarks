// Pand 12176234 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176234",
  origin: [121168.77,486229.99],
  groundHeight: 43.822,
  groundSamplePoints: [[-0.716,-3.197],[0.13,-3.385],[-1.561,-3.008],[-0.944,-4.221]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [1.269,-2.244,-0.55],
      [-2.112,-1.49,-0.55],
      [-1.277,2.272,-0.55],
      [2.107,1.519,-0.55],
      [1.667,-0.455,-0.55],
      [-1.686,0.432,-0.55],
      [1.667,-0.455,6.045],
      [2.107,1.519,3.709],
      [-1.277,2.272,3.983],
      [-1.686,0.432,6.159],
      [-2.112,-1.49,3.63],
      [1.269,-2.244,3.691],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.113,-1.502],[1.269,-2.256]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.63,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.106,1.507],[-1.278,2.259]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.72,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176234-amsterdam",
  name: "Pand 12176234 (Amsterdam)",
  description: "Pand 12176234 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
