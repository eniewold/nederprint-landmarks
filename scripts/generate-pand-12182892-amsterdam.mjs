// Pand 12182892 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182892",
  origin: [121978.31,485856.86],
  groundHeight: 44.853,
  groundSamplePoints: [[4.954,1.188],[4.467,3.221],[5.442,-0.845],[5.975,1.433]],
  groundNapM: 1.863,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-4.6675,3.1937,3.2138],
      [2.6626,4.7913,3.1542],
      [2.5266,4.7624,3.1546],
      [2.5266,4.7624,-0.55],
      [2.6626,4.7913,-0.55],
      [-4.6675,3.1937,-0.55],
      [2.4881,4.9178,3.1554],
      [2.4881,4.9178,-0.55],
      [-2.7221,-4.9332,3.2218],
      [-2.7221,-4.9332,-0.55],
      [4.5694,-3.1802,3.163],
      [4.5694,-3.1802,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [8,10,1],
      [4,11,9],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,9,0],
      [0,9,8],
      [9,11,8],
      [8,11,10],
      [11,4,10],
      [10,4,1],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.617,-3.193],[2.666,4.939]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.48,0.623]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.627,3.189],[-2.675,-4.943]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.53,0.623]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.666,4.939],[-4.627,3.189]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.49,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182892-amsterdam",
  name: "Pand 12182892 (Amsterdam)",
  description: "Pand 12182892 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: [],
});
