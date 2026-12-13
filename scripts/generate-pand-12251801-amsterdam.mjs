// Pand 12251801 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251801",
  origin: [121461.59,486041.61],
  groundHeight: 43.764,
  groundSamplePoints: [[0.616,2.677],[-0.387,2.908],[1.619,2.446],[0.852,3.7]],
  groundNapM: 0.774,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.7334,1.8337,11.8658],
      [-2.3594,-0.8976,11.8668],
      [1.6481,-1.8192,11.8677],
      [1.6481,-1.8192,-0.55],
      [-2.3594,-0.8976,-0.55],
      [-1.7334,1.8337,-0.55],
      [2.2742,0.9121,11.8666],
      [2.2742,0.9121,-0.55],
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
    line: [[2.319,0.899],[-1.693,1.823]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.77,0.72],[3.96,5.7,0.65],[6.71,8.44,0.65],[9.45,11.19,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12251801-amsterdam",
  name: "Pand 12251801 (Amsterdam)",
  description: "Pand 12251801 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
