// Tweede Leliedwarsstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169906",
  origin: [120525.39,487579.25],
  groundHeight: 43.809,
  groundSamplePoints: [[3.876,1.385],[3.376,2.784],[4.376,-0.014],[4.865,1.738]],
  groundNapM: 0.819,
  parts: [
  {
    vertices: [
      [3.608,-1.877,-0.55],
      [-1.57,-3.753,-0.55],
      [-3.603,1.859,-0.55],
      [1.608,3.72,-0.55],
      [0.453,3.307,-0.55],
      [2.372,-2.324,-0.55],
      [1.608,3.72,8.134],
      [0.453,3.307,11.959],
      [3.608,-1.877,7.727],
      [-3.603,1.859,12.004],
      [-1.57,-3.753,11.867],
      [2.372,-2.324,11.823],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [4,0,5],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [10,2,1],
      [2,10,9],
      [11,1,5],
      [1,11,10],
      [2,9,7],
      [7,4,2],
      [8,5,0],
      [5,8,11],
      [9,10,11],
      [11,7,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.604,-1.867],[1.605,3.729]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.93,0.629],[4.12,5.94,0.629],[6.95,8.78,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 9.42,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-leliedwarsstraat-22-amsterdam",
  name: "Tweede Leliedwarsstraat 22 (Amsterdam)",
  description: "Tweede Leliedwarsstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00231/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002587?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
