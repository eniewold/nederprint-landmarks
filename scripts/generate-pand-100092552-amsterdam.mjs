// Pand 100092552 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092552",
  origin: [120963.14,487635.48],
  groundHeight: 44.325,
  groundSamplePoints: [[2.977,-1.72],[4.015,0.095],[1.939,-3.535],[3.888,-2.241]],
  groundNapM: 1.335,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.3758,-0.2558,2.411],
      [-2.3663,0.3041,2.4123],
      [-4.0059,-2.5579,2.4112],
      [-4.0059,-2.5579,-0.55],
      [-2.3663,0.3041,-0.55],
      [-1.3758,-0.2558,-0.55],
      [3.8364,2.5895,2.4132],
      [3.8364,2.5895,-0.55],
      [-0.3127,-4.6675,2.4125],
      [-0.3127,-4.6675,-0.55],
      [0.1481,4.7041,2.4118],
      [-1.9764,0.981,2.4138],
      [-1.9764,0.981,-0.55],
      [0.1481,4.7041,-0.55],
      [-0.9859,0.4211,2.4125],
      [-0.9859,0.4211,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,6],
      [7,9,3],
      [6,10,11],
      [12,13,7],
      [14,6,11],
      [12,7,15],
      [14,0,6],
      [7,5,15],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [7,13,6],
      [6,13,10],
      [13,12,10],
      [10,12,11],
      [12,15,11],
      [11,15,14],
      [15,5,14],
      [14,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.271,-4.679],[3.881,2.58]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.73,0.623]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.192,4.69],[-1.934,0.973]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.96,-2.569],[-0.271,-4.679]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092552-amsterdam",
  name: "Pand 100092552 (Amsterdam)",
  description: "Pand 100092552 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: [],
});
