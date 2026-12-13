// Hoogte Kadijk 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180981",
  origin: [122999.29,486869.04],
  groundHeight: 44.783,
  groundSamplePoints: [[3.994,6.618],[5.001,6.011],[2.988,7.225],[4.536,7.517]],
  groundNapM: 1.793,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.2619,-5.5001,13.4392],
      [5.2649,4.2609,10.2927],
      [3.2964,5.4365,13.4138],
      [3.2964,5.4365,-0.55],
      [5.2649,4.2609,-0.55],
      [-3.2619,-5.5001,-0.55],
      [-5.3495,-4.2397,10.3818],
      [-5.3495,-4.2397,-0.55],
      [-1.3224,-6.6661,10.3572],
      [-1.3224,-6.6661,-0.55],
      [1.238,6.687,10.3854],
      [1.238,6.687,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,6,2],
      [3,7,11],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
      [3,11,2],
      [2,11,10],
      [11,7,10],
      [10,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.303,-4.251],[-1.276,-6.679]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.58,0.508],[3.77,5.31,0.508],[6.32,7.86,0.508],[8.87,10.41,0.508]],
    depth: 0.41,
    arch: 0,
    crown: 11.05,
    sill: false,
    ledge: 3.1,
    top: {"center":2.35,"width":3.62,"peak":13.44,"eave":10.9,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.311,4.248],[1.284,6.675]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.508],[3.77,5.31,0.508],[6.32,7.86,0.508],[8.87,10.41,0.508]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-85-amsterdam",
  name: "Hoogte Kadijk 85 (Amsterdam)",
  description: "Hoogte Kadijk 85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00643/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2"],
});
