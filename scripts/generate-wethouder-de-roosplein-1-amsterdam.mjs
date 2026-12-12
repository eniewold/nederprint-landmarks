// Wethouder De Roosplein 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012207328",
  origin: [127866.11,478632.14],
  groundHeight: 42.651,
  groundSamplePoints: [[-4.246,-0.697],[-4.201,0.136]],
  groundNapM: -0.339,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.891,1.649,-0.55],
      [1.857,-1.684,-0.55],
      [-1.895,-1.67,-0.55],
      [-1.86,1.66,-0.55],
      [1.857,-1.684,2.378],
      [1.891,1.649,2.357],
      [-1.86,1.66,2.358],
      [-1.895,-1.67,2.379],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.895,-1.659],[1.856,-1.672]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.4931988508616485]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-roosplein-1-amsterdam",
  name: "Wethouder De Roosplein 1",
  description: "De gevel aan de waterzijde is circa 3,75 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_10-13-12_00583/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
