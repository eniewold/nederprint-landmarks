// Pand 12173607 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173607",
  origin: [120718.11,487160.31],
  groundHeight: 44.234,
  groundSamplePoints: [[-3.76,0.233],[-3.848,-1.19],[-3.672,1.657],[-4.808,0.298]],
  groundNapM: 1.244,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.5431,2.7129,2.4274],
      [-2.2788,3.0096,2.4908],
      [-2.6302,-2.6857,2.4629],
      [-2.6302,-2.6857,-0.55],
      [-2.2788,3.0096,-0.55],
      [2.5431,2.7129,-0.55],
      [2.1965,-2.9824,2.3995],
      [2.1965,-2.9824,-0.55],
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
    line: [[-2.237,2.997],[-2.589,-2.697]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.78,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.236,-2.994],[2.586,2.701]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.73,0.61]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.586,2.701],[-2.237,2.997]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.76,0.524]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173607-amsterdam",
  name: "Pand 12173607 (Amsterdam)",
  description: "Pand 12173607 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
