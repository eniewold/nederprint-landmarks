// Pand 12182337 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182337",
  origin: [121843.01,486071.47],
  groundHeight: 44.324,
  groundSamplePoints: [[0.613,-2.274],[-0.432,-2.57],[1.658,-1.977],[0.899,-3.284]],
  groundNapM: 1.334,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.7212,1.6629,2.3428],
      [-2.4432,0.2422,2.7893],
      [-1.8938,-1.5634,2.6537],
      [-1.8938,-1.5634,-0.55],
      [-2.4432,0.2422,-0.55],
      [1.7212,1.6629,-0.55],
      [2.2895,-0.3756,2.1964],
      [2.2895,-0.3756,-0.55],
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
    line: [[-1.846,-1.568],[2.334,-0.382]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.761,1.648],[-2.399,0.236]],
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
  slug: "pand-12182337-amsterdam",
  name: "Pand 12182337 (Amsterdam)",
  description: "Pand 12182337 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
