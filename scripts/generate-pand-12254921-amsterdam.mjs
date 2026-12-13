// Pand 12254921 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254921",
  origin: [122069.93,486358.31],
  groundHeight: 44.069,
  groundSamplePoints: [[-0.863,2.893],[-2.225,2.48],[0.499,3.305],[-1.168,3.897]],
  groundNapM: 1.079,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.2391,0.7837,9.0644],
      [3.1745,-0.751,9.0632],
      [2.2062,2.4348,9.0607],
      [2.2062,2.4348,-0.55],
      [3.1745,-0.751,-0.55],
      [-3.2391,0.7837,-0.55],
      [-2.3062,-2.4054,9.067],
      [-2.3062,-2.4054,-0.55],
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
    line: [[2.252,2.426],[-3.195,0.775]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.609],[3.98,5.68,0.609],[6.69,8.38,0.609]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254921-amsterdam",
  name: "Pand 12254921 (Amsterdam)",
  description: "Pand 12254921 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
