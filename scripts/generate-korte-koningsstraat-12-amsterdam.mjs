// Korte Koningsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247577",
  origin: [122012.48,487190.63],
  groundHeight: 44.886,
  groundSamplePoints: [[2.606,-2.411],[4.23,-0.603],[0.982,-4.218],[3.387,-3.112]],
  groundNapM: 1.896,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-4.8714,-2.2618,1.6156],
      [-1.6927,-5.1168,4.1985],
      [4.8062,2.1131,4.2265],
      [4.8062,2.1131,-0.55],
      [-1.6927,-5.1168,-0.55],
      [-4.8714,-2.2618,-0.55],
      [1.4275,5.1479,1.4769],
      [1.4275,5.1479,-0.55],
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
    line: [[-1.646,-5.124],[4.849,2.107]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.4,0.575]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.04,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-12-amsterdam",
  name: "Korte Koningsstraat 12 (Amsterdam)",
  description: "Korte Koningsstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2"],
});
