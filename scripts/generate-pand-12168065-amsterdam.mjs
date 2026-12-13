// Pand 12168065 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168065",
  origin: [121137.67,487949.92],
  groundHeight: 44.079,
  groundSamplePoints: [[1.82,2.998],[2.939,2.369],[0.701,3.628],[2.334,3.913]],
  groundNapM: 1.089,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.6234,-0.4869,3.2721],
      [-2.8486,-0.3361,3.2736],
      [-3.0849,-0.7466,3.2777],
      [-3.0849,-0.7466,-0.55],
      [-2.8486,-0.3361,-0.55],
      [-2.6234,-0.4869,-0.55],
      [1.1646,-3.2598,3.1951],
      [1.1646,-3.2598,-0.55],
      [3.3514,0.5748,3.1736],
      [-0.3927,2.6811,3.2424],
      [-0.3927,2.6811,-0.55],
      [3.3514,0.5748,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,9],
      [10,11,7],
      [0,6,9],
      [10,7,5],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,11,6],
      [6,11,8],
      [11,10,8],
      [8,10,9],
      [10,5,9],
      [9,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.21,-3.27],[3.396,0.563]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168065-amsterdam",
  name: "Pand 12168065 (Amsterdam)",
  description: "Pand 12168065 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
