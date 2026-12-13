// Pand 12167480 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167480",
  origin: [121448.14,486159.19],
  groundHeight: 43.915,
  groundSamplePoints: [[-0.818,-3.557],[1.132,-4.004],[-2.767,-3.111],[-1.052,-4.581]],
  groundNapM: 0.925,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-4.4569,-1.3376,2.943],
      [3.3398,-3.1239,2.8273],
      [4.3682,1.3621,2.572],
      [4.3682,1.3621,-0.55],
      [3.3398,-3.1239,-0.55],
      [-4.4569,-1.3376,-0.55],
      [-3.4285,3.1435,2.6876],
      [-3.4285,3.1435,-0.55],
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
    line: [[-4.415,-1.348],[3.383,-3.135]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.16,0.604]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.41,1.349],[-3.387,3.136]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.94,0.604]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.383,-3.135],[4.41,1.349]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.387,3.136],[-4.415,-1.348]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167480-amsterdam",
  name: "Pand 12167480 (Amsterdam)",
  description: "Pand 12167480 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: [],
});
