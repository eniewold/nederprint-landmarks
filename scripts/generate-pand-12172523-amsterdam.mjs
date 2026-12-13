// Pand 12172523 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172523",
  origin: [120682.42,488285.61],
  groundHeight: 43.457,
  groundSamplePoints: [[0.557,-2.218],[0.014,-2.355],[1.1,-2.08],[0.815,-3.236]],
  groundNapM: 0.467,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.3588,0.6401,2.4373],
      [-0.9027,-1.1694,2.3774],
      [1.2672,-0.6189,2.4163],
      [1.2672,-0.6189,-0.55],
      [-0.9027,-1.1694,-0.55],
      [-1.3588,0.6401,-0.55],
      [0.811,1.1906,2.4712],
      [0.811,1.1906,-0.55],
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
    line: [[-0.86,-1.184],[1.312,-0.634]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172523-amsterdam",
  name: "Pand 12172523 (Amsterdam)",
  description: "Pand 12172523 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
