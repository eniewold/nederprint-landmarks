// Pand 12181890 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181890",
  origin: [122198.98,487029.76],
  groundHeight: 43.692,
  groundSamplePoints: [[3.893,2.662],[3.076,3.859],[4.711,1.465],[4.76,3.255]],
  groundNapM: 0.702,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.0947,4.3036,2.4761],
      [-4.4517,0.5089,2.4804],
      [-1.1811,-4.2798,2.4688],
      [-1.1811,-4.2798,-0.55],
      [-4.4517,0.5089,-0.55],
      [1.0947,4.3036,-0.55],
      [4.3653,-0.4851,2.4646],
      [4.3653,-0.4851,-0.55],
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
    line: [[4.414,-0.493],[1.143,4.295]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.79,0.618]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.409,0.503],[-1.139,-4.286]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.79,0.618]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181890-amsterdam",
  name: "Pand 12181890 (Amsterdam)",
  description: "Pand 12181890 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000584/equirectangular/panorama_4000.jpg"],
});
