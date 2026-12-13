// Pand 12182195 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182195",
  origin: [122089.63,486301.84],
  groundHeight: 44.656,
  groundSamplePoints: [[-0.825,2.945],[2.212,3.846],[-3.862,2.044],[-1.124,3.952]],
  groundNapM: 1.666,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-5.5632,-3.5018,3.8625],
      [0.9268,-1.4832,3.8662],
      [0.2919,1.8879,3.8729],
      [0.2919,1.8879,-0.55],
      [0.9268,-1.4832,-0.55],
      [-5.5632,-3.5018,-0.55],
      [6.5455,0.2656,2.4202],
      [0.2919,1.8879,3.6697],
      [0.9268,-1.4832,2.337],
      [6.5455,0.2656,-0.55],
      [5.5885,3.4654,3.7244],
      [5.5885,3.4654,-0.55],
      [-6.5634,-0.1417,3.8705],
      [-6.5634,-0.1417,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [4,3,9],
      [10,7,6],
      [9,3,11],
      [2,12,0],
      [5,13,3],
      [5,4,0],
      [0,4,8],
      [0,8,1],
      [8,7,1],
      [1,7,2],
      [4,9,8],
      [8,9,6],
      [9,11,6],
      [6,11,10],
      [11,3,10],
      [10,3,7],
      [3,13,7],
      [7,13,2],
      [2,13,12],
      [13,5,12],
      [12,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.633,3.453],[-6.515,-0.151]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.93,0.522]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.586,0.255],[5.633,3.453]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182195-amsterdam",
  name: "Pand 12182195 (Amsterdam)",
  description: "Pand 12182195 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: [],
});
