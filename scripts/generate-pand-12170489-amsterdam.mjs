// Pand 12170489 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170489",
  origin: [122646.21,486518.62],
  groundHeight: 43.581,
  groundSamplePoints: [[3.728,0.6],[4.353,1.683],[3.104,-0.484],[3.162,0.809]],
  groundNapM: 0.591,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.051,3.863,2.5283],
      [-0.2713,5.7744,2.4041],
      [-3.5351,-0.078,2.5047],
      [-3.5351,-0.078,-0.55],
      [-0.2713,5.7744,-0.55],
      [3.051,3.863,-0.55],
      [-1.1694,-1.4521,2.5933],
      [-1.1694,-1.4521,-0.55],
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
    line: [[-1.169,-1.452],[3.051,3.863]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.85,0.523]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.535,-0.078],[-1.169,-1.452]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170489-amsterdam",
  name: "Pand 12170489 (Amsterdam)",
  description: "Pand 12170489 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
