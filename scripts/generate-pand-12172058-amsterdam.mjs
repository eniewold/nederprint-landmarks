// Pand 12172058 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172058",
  origin: [120619.14,487985.9],
  groundHeight: 44.008,
  groundSamplePoints: [[2.953,0.556],[2.731,1.786],[3.175,-0.674],[3.986,0.742]],
  groundNapM: 1.018,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.0978,2.1596,3.1181],
      [-1.2193,-2.7659,3.1691],
      [2.0255,-2.1319,3.0065],
      [2.0255,-2.1319,-0.55],
      [-1.2193,-2.7659,-0.55],
      [-2.0978,2.1596,-0.55],
      [1.1375,2.7936,2.9554],
      [1.1375,2.7936,-0.55],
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
    line: [[2.068,-2.144],[1.181,2.777]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.31,0.544]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.181,2.777],[-2.059,2.145]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.059,2.145],[-1.171,-2.776]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.171,-2.776],[2.068,-2.144]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172058-amsterdam",
  name: "Pand 12172058 (Amsterdam)",
  description: "Pand 12172058 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
