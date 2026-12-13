// Pand 12177084 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177084",
  origin: [121006.45,486153.26],
  groundHeight: 43.695,
  groundSamplePoints: [[0.757,3.264],[2.259,2.916],[-0.745,3.611],[0.994,4.287]],
  groundNapM: 0.705,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.4128,1.2647,4.345],
      [-2.5917,2.6557,3.0196],
      [-3.4981,-1.246,3.1169],
      [-3.4981,-1.246,-0.55],
      [-2.5917,2.6557,-0.55],
      [3.4128,1.2647,-0.55],
      [2.5114,-2.637,4.4423],
      [2.5114,-2.637,-0.55],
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
    line: [[3.457,1.253],[-2.552,2.644]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.644]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.553,-2.65],[3.457,1.253]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.64,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177084-amsterdam",
  name: "Pand 12177084 (Amsterdam)",
  description: "Pand 12177084 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
