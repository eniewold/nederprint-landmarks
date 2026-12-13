// Nieuwezijds Voorburgwal 93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093074",
  origin: [121284.32,487559.4],
  groundHeight: 43.87,
  groundSamplePoints: [[-4.126,0.097],[-3.566,1.122],[-5.048,0.6],[-4.487,1.626]],
  groundNapM: 0.88,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.5218,2.5738,9.8876],
      [-1.8637,1.514,10.0204],
      [-1.9772,1.1806,10.4656],
      [-1.9772,1.1806,-0.55],
      [-1.8637,1.514,-0.55],
      [2.5218,2.5738,-0.55],
      [3.0062,0.5816,12.9287],
      [3.0062,0.5816,-0.55],
      [-3.0329,-0.6851,12.8378],
      [-3.0329,-0.6851,-0.55],
      [-4.1074,-2.59,10.3488],
      [-4.1074,-2.59,-0.55],
      [3.3393,-0.7907,10.8106],
      [3.3393,-0.7907,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,2,8],
      [9,3,7],
      [10,6,8],
      [9,7,11],
      [10,12,6],
      [7,13,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [3,9,2],
      [2,9,8],
      [9,11,8],
      [8,11,10],
      [11,13,10],
      [10,13,12],
      [13,7,12],
      [12,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.566,2.56],[-1.821,1.5]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.54,6.79,0.65],[7.8,10.06,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-93-amsterdam",
  name: "Nieuwezijds Voorburgwal 93 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 93 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2"],
});
