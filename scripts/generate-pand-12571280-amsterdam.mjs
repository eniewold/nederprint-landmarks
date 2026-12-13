// Pand 12571280 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571280",
  origin: [122810.8,487382.94],
  groundHeight: 44.163,
  groundSamplePoints: [[-1.696,-3.903],[-0.367,-4.489],[-3.025,-3.317],[-2.119,-4.864]],
  groundNapM: 1.173,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.7686,1.4948,4.0686],
      [-1.5599,3.8545,4.0571],
      [-3.8582,-1.4945,4.0626],
      [-3.8582,-1.4945,-0.55],
      [-1.5599,3.8545,-0.55],
      [3.7686,1.4948,-0.55],
      [1.4498,-3.8337,4.0538],
      [1.4498,-3.8337,-0.55],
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
    line: [[-3.809,-1.496],[1.507,-3.84]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.619]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.507,-3.84],[3.815,1.492]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.619]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.815,1.492],[-1.501,3.836]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.619]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.501,3.836],[-3.809,-1.496]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.619]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571280-amsterdam",
  name: "Pand 12571280 (Amsterdam)",
  description: "Pand 12571280 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
