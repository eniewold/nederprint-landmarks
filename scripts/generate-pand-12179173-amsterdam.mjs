// Pand 12179173 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179173",
  origin: [121440.55,486053.13],
  groundHeight: 43.641,
  groundSamplePoints: [[0.865,3.751],[-0.178,3.991],[1.907,3.511],[1.101,4.774]],
  groundNapM: 0.651,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.5671,2.9261,2.5457],
      [-2.6843,-1.9452,2.4703],
      [1.4822,-2.9069,2.4703],
      [1.4822,-2.9069,-0.55],
      [-2.6843,-1.9452,-0.55],
      [-1.5671,2.9261,-0.55],
      [2.6044,1.9644,2.5507],
      [2.6044,1.9644,-0.55],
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
    line: [[2.646,1.955],[-1.523,2.916]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.646,-1.957],[1.524,-2.918]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179173-amsterdam",
  name: "Pand 12179173 (Amsterdam)",
  description: "Pand 12179173 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
