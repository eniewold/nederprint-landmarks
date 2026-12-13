// Pand 12172343 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172343",
  origin: [120833.04,486825.04],
  groundHeight: 43.974,
  groundSamplePoints: [[-3.492,0.269],[-3.914,-6.253],[-3.069,6.791],[-4.539,0.337]],
  groundNapM: 0.984,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.9139,12.94,2.824],
      [-1.3387,13.2353,2.9312],
      [-2.637,-6.7788,2.7868],
      [-2.637,-6.7788,-0.55],
      [-1.3387,13.2353,-0.55],
      [2.9139,12.94,-0.55],
      [1.701,-6.5086,2.6866],
      [1.701,-6.5086,-0.55],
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
    line: [[-1.339,13.235],[-2.637,-6.779]],
    margin: 0.44,
    bays: 9,
    entrance: 4,
    storeys: [[0.53,2.13,0.559]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172343-amsterdam",
  name: "Pand 12172343 (Amsterdam)",
  description: "Pand 12172343 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 9 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
