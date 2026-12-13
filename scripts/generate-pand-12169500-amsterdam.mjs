// Pand 12169500 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169500",
  origin: [120828.81,486853.38],
  groundHeight: 43.863,
  groundSamplePoints: [[-1.086,-4.05],[-5.545,-3.712],[3.374,-4.389],[-1.165,-5.097]],
  groundNapM: 0.873,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [7.8957,-3.3702,2.9137],
      [8.2788,2.7743,2.7745],
      [1.9415,3.2676,2.7715],
      [1.9415,3.2676,-0.55],
      [8.2788,2.7743,-0.55],
      [7.8957,-3.3702,-0.55],
      [1.2656,-2.8664,2.9119],
      [1.2656,-2.8664,-0.55],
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
    line: [[1.266,-2.866],[7.896,-3.37]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.23,0.511]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[7.936,-3.381],[8.32,2.763]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.12,0.644]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169500-amsterdam",
  name: "Pand 12169500 (Amsterdam)",
  description: "Pand 12169500 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
