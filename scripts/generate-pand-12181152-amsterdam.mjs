// Pand 12181152 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181152",
  origin: [122889.39,486370.41],
  groundHeight: 43.623,
  groundSamplePoints: [[2.39,4.161],[4.906,2.712],[-0.125,5.61],[2.914,5.071]],
  groundNapM: 0.633,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-6.8015,-0.0732,2.0706],
      [3.2565,-5.8676,2.0516],
      [6.698,0.1052,2.6305],
      [6.698,0.1052,-0.55],
      [3.2565,-5.8676,-0.55],
      [-6.8015,-0.0732,-0.55],
      [-3.36,5.8996,2.6495],
      [-3.36,5.8996,-0.55],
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
    line: [[6.747,0.093],[-3.314,5.889]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,1.93,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181152-amsterdam",
  name: "Pand 12181152 (Amsterdam)",
  description: "Pand 12181152 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: [],
});
