// Pand 12181970 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181970",
  origin: [122059.52,486357.19],
  groundHeight: 43.715,
  groundSamplePoints: [[3.033,0.934],[2.61,2.303],[3.455,-0.434],[4.036,1.244]],
  groundNapM: 0.725,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.5438,-2.1908,3.8144],
      [0.8547,3.2866,2.3143],
      [-2.6311,2.2284,2.3712],
      [-2.6311,2.2284,-0.55],
      [0.8547,3.2866,-0.55],
      [2.5438,-2.1908,-0.55],
      [-0.9711,-3.2587,3.8714],
      [-0.9711,-3.2587,-0.55],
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
    line: [[2.588,-2.201],[0.898,3.273]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.94,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.591,2.216],[-0.929,-3.267]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.98,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.929,-3.267],[2.588,-2.201]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.898,3.273],[-2.591,2.216]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181970-amsterdam",
  name: "Pand 12181970 (Amsterdam)",
  description: "Pand 12181970 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
