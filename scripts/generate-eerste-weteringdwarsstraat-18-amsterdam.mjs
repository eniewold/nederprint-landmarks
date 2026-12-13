// Eerste Weteringdwarsstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177115",
  origin: [121026.91,486113.77],
  groundHeight: 43.745,
  groundSamplePoints: [[1.5,6.797],[0.74,6.963],[2.26,6.63],[1.725,7.822]],
  groundNapM: 0.755,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.9427,3.1444,12.6635],
      [-2.7666,-5.1407,1.2062],
      [0.2705,-5.811,1.1866],
      [0.2705,-5.811,-0.55],
      [-2.7666,-5.1407,-0.55],
      [-0.9427,3.1444,-0.55],
      [2.0942,2.4443,12.6039],
      [2.0942,2.4443,-0.55],
      [2.689,5.1576,8.7744],
      [2.689,5.1576,-0.55],
      [-0.3477,5.8225,8.8839],
      [-0.3477,5.8225,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,0,6],
      [7,5,9],
      [10,0,8],
      [9,5,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,9,6],
      [6,9,8],
      [9,11,8],
      [8,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.731,5.145],[-0.309,5.811]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.21,0.58],[7.11,8.85,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.49,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-18-amsterdam",
  name: "Eerste Weteringdwarsstraat 18 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2"],
});
