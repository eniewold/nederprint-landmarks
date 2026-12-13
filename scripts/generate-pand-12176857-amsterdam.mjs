// Pand 12176857 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176857",
  origin: [120857.1,487183.13],
  groundHeight: 44.586,
  groundSamplePoints: [[-2.512,0.169],[-2.469,0.822],[-2.555,-0.484],[-3.56,0.238]],
  groundNapM: 1.596,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.295,-1.2135,1.0765],
      [1.0443,-1.37,2.972],
      [1.2122,1.2451,2.949],
      [1.2122,1.2451,-0.55],
      [1.0443,-1.37,-0.55],
      [-1.295,-1.2135,-0.55],
      [-1.1222,1.4015,1.0583],
      [-1.1222,1.4015,-0.55],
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
    line: [[1.084,-1.38],[1.256,1.232]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176857-amsterdam",
  name: "Pand 12176857 (Amsterdam)",
  description: "Pand 12176857 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
