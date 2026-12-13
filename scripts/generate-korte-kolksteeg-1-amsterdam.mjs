// Korte Kolksteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179356",
  origin: [121394.0,487758.78],
  groundHeight: 44.075,
  groundSamplePoints: [[1.132,3.566],[0.212,3.894],[2.052,3.239],[1.484,4.556]],
  groundNapM: 1.085,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.614,-1.7332,12.0591],
      [1.2553,-2.7933,12.0345],
      [2.4763,1.6542,11.9565],
      [2.4763,1.6542,-0.55],
      [1.2553,-2.7933,-0.55],
      [-2.614,-1.7332,-0.55],
      [-1.2016,2.9566,11.9762],
      [-1.2016,2.9566,-0.55],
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
    line: [[2.519,1.64],[-1.16,2.949]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.75,0.65],[6.76,8.52,0.65],[9.53,11.29,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.93,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-kolksteeg-1-amsterdam",
  name: "Korte Kolksteeg 1 (Amsterdam)",
  description: "Korte Kolksteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004075?volgnummer=2"],
});
