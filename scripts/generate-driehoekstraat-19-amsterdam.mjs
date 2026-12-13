// Driehoekstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176789",
  origin: [120703.28,488391.45],
  groundHeight: 43.788,
  groundSamplePoints: [[-4.277,-1.014],[-4.04,-2.142],[-4.515,0.114],[-5.305,-1.231]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [2.569,3.006,-0.55],
      [2.847,1.689,-0.55],
      [2.707,1.655,-0.55],
      [3.406,-1.533,-0.55],
      [-2.481,-2.988,-0.55],
      [-3.431,1.523,-0.55],
      [2.847,1.689,3.374],
      [2.569,3.006,3.379],
      [2.707,1.655,3.375],
      [-3.431,1.523,3.418],
      [3.406,-1.533,3.363],
      [-2.481,-2.988,3.401],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [0,7,6],
      [6,1,0],
      [6,2,1],
      [2,6,8],
      [5,9,7],
      [7,0,5],
      [2,8,10],
      [10,3,2],
      [11,5,4],
      [5,11,9],
      [10,4,3],
      [4,10,11],
      [7,9,8],
      [8,6,7],
      [11,10,8],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.432,1.52],[-2.481,-2.991]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.36,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driehoekstraat-19-amsterdam",
  name: "Driehoekstraat 19 (Amsterdam)",
  description: "Driehoekstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00820/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003309?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
