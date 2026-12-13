// Pand 12251312 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251312",
  origin: [122243.16,486185.39],
  groundHeight: 43.799,
  groundSamplePoints: [[-2.716,-0.856],[-2.941,-0.141],[-2.492,-1.572],[-3.718,-1.171]],
  groundNapM: 0.809,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.9227,0.9887,14.4564],
      [1.8384,-0.9733,14.4538],
      [0.9436,1.8834,14.4496],
      [0.9436,1.8834,-0.55],
      [1.8384,-0.9733,-0.55],
      [-1.9227,0.9887,-0.55],
      [-1.0279,-1.8776,14.451],
      [-1.0279,-1.8776,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,1,0],
      [5,4,7],
      [3,5,2],
      [2,5,0],
      [4,3,1],
      [1,3,2],
      [5,7,0],
      [0,7,6],
      [7,4,6],
      [6,4,1],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.877,0.979],[-0.979,-1.883]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72],[3.91,5.62,0.65],[6.63,8.34,0.65],[9.35,11.05,0.65],[12.06,13.77,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12251312-amsterdam",
  name: "Pand 12251312 (Amsterdam)",
  description: "Pand 12251312 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
