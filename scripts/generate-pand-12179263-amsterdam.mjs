// Pand 12179263 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179263",
  origin: [121371.24,486178.1],
  groundHeight: 44.186,
  groundSamplePoints: [[3.822,-0.878],[4.326,1.325],[3.317,-3.081],[4.845,-1.113]],
  groundNapM: 1.196,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.5422,-3.8294,6.7509],
      [1.4526,-4.9721,6.6093],
      [3.4756,3.8378,3.7611],
      [3.4756,3.8378,-0.55],
      [1.4526,-4.9721,-0.55],
      [-3.5422,-3.8294,-0.55],
      [-1.5289,4.9855,3.9028],
      [-1.5289,4.9855,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.497,-4.983],[3.515,3.829]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.58,0.539]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.503,-3.838],[1.497,-4.983]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.42,0.558],[4.5,5.88,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.515,3.829],[-1.491,4.977]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.28,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179263-amsterdam",
  name: "Pand 12179263 (Amsterdam)",
  description: "Pand 12179263 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: [],
});
