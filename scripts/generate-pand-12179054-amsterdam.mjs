// Pand 12179054 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179054",
  origin: [121180.68,487787.9],
  groundHeight: 43.574,
  groundSamplePoints: [[-3.207,2.175],[-2.714,2.909],[-3.7,1.442],[-4.078,2.761]],
  groundNapM: 0.584,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.0888,-2.8459,11.4099],
      [3.0373,-0.0194,11.4098],
      [-1.1427,2.9033,11.4138],
      [-1.1427,2.9033,-0.55],
      [3.0373,-0.0194,-0.55],
      [1.0888,-2.8459,-0.55],
      [-3.1163,-0.0328,11.4135],
      [-3.1163,-0.0328,-0.55],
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
    line: [[-1.1,2.89],[-3.072,-0.045]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.15,0.72],[5.23,7.53,0.58],[8.43,10.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179054-amsterdam",
  name: "Pand 12179054 (Amsterdam)",
  description: "Pand 12179054 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
