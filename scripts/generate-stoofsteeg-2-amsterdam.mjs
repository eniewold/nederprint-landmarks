// Stoofsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093088",
  origin: [121629.32,487298.12],
  groundHeight: 44.106,
  groundSamplePoints: [[2.151,3.482],[3.153,2.943],[1.15,4.02],[2.649,4.407]],
  groundNapM: 1.116,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.5292,1.8824,12.3251],
      [-3.5058,-1.1039,8.1415],
      [0.3282,-3.4398,8.2117],
      [0.3282,-3.4398,-0.55],
      [-3.5058,-1.1039,-0.55],
      [-1.5292,1.8824,-0.55],
      [2.1805,-0.6914,12.0772],
      [2.1805,-0.6914,-0.55],
      [3.4732,1.2269,9.7464],
      [3.4732,1.2269,-0.55],
      [-0.5362,3.3812,10.5117],
      [-0.5362,3.3812,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,0,6],
      [7,5,9],
      [8,10,0],
      [5,11,9],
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
    line: [[3.515,1.216],[-0.491,3.37]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.44,6.58,0.65],[7.59,9.74,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.38,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoofsteeg-2-amsterdam",
  name: "Stoofsteeg 2 (Amsterdam)",
  description: "Stoofsteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005053?volgnummer=2"],
});
