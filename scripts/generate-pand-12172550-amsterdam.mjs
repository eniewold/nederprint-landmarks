// Pand 12172550 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172550",
  origin: [120736.1,488335.43],
  groundHeight: 43.463,
  groundSamplePoints: [[3.422,0.83],[3.252,1.49],[3.592,0.17],[4.439,1.092]],
  groundNapM: 0.473,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.8423,-1.7979,2.5397],
      [2.4121,-0.8116,2.5575],
      [1.7324,1.8281,2.557],
      [1.7324,1.8281,-0.55],
      [2.4121,-0.8116,-0.55],
      [-1.8423,-1.7979,-0.55],
      [-2.477,0.8517,2.5391],
      [-2.477,0.8517,-0.55],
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
    line: [[2.455,-0.827],[1.775,1.813]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.775,1.813],[-2.431,0.838]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172550-amsterdam",
  name: "Pand 12172550 (Amsterdam)",
  description: "Pand 12172550 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
