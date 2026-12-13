// Pand 12174047 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174047",
  origin: [120491.59,487785.56],
  groundHeight: 44.046,
  groundSamplePoints: [[2.223,0.76],[1.982,1.47],[2.465,0.05],[3.217,1.098]],
  groundNapM: 1.056,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.5063,-1.7272,2.4193],
      [1.3846,-1.0802,2.5273],
      [0.4203,1.7559,2.4163],
      [0.4203,1.7559,-0.55],
      [1.3846,-1.0802,-0.55],
      [-0.5063,-1.7272,-0.55],
      [-1.4754,1.1139,2.3084],
      [-1.4754,1.1139,-0.55],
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
    line: [[1.429,-1.095],[0.462,1.744]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174047-amsterdam",
  name: "Pand 12174047 (Amsterdam)",
  description: "Pand 12174047 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
