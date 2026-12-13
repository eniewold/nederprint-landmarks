// Pand 12176495 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176495",
  origin: [120879.3,487772.29],
  groundHeight: 43.901,
  groundSamplePoints: [[2.891,-1.7],[3.65,-0.426],[2.131,-2.975],[3.793,-2.238]],
  groundNapM: 0.911,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.208,1.5564,2.2674],
      [-0.264,3.5966,3.141],
      [-3.2988,-1.5722,2.7346],
      [-3.2988,-1.5722,-0.55],
      [-0.264,3.5966,-0.55],
      [3.208,1.5564,-0.55],
      [0.1684,-3.5473,1.8713],
      [0.1684,-3.5473,-0.55],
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
    line: [[-0.218,3.581],[-3.258,-1.584]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.07,0.632]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176495-amsterdam",
  name: "Pand 12176495 (Amsterdam)",
  description: "Pand 12176495 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
