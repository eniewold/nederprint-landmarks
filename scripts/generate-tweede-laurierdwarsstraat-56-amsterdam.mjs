// Tweede Laurierdwarsstraat 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174888",
  origin: [120409.71,487176.28],
  groundHeight: 43.557,
  groundSamplePoints: [[5.872,2.433],[6.333,1.332],[5.411,3.535],[6.841,2.839]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [5.549,-0.304,-0.55],
      [-3.703,-4.091,-0.55],
      [-5.59,0.207,-0.55],
      [3.705,4.102,-0.55],
      [-4.526,-2.218,-0.55],
      [-4.996,0.456,-0.55],
      [-1.993,1.715,-0.55],
      [-0.074,-2.606,-0.55],
      [3.705,4.102,10.972],
      [-1.993,1.715,8.364],
      [-1.993,1.715,10.952],
      [-0.074,-2.606,8.183],
      [-0.074,-2.606,10.995],
      [-5.59,0.207,9.344],
      [-4.526,-2.218,8.267],
      [-4.526,-2.218,9.3],
      [-4.996,0.456,9.223],
      [-4.996,0.456,8.367],
      [5.549,-0.304,11.015],
      [-3.703,-4.091,8.189],
      [-4.24,-2.242,9.25],
      [-4.24,-2.242,8.262],
    ],
    faces: [
      [4,2,5],
      [7,6,3],
      [3,0,7],
      [7,1,4],
      [6,4,5],
      [6,7,4],
      [9,10,8],
      [3,6,9],
      [9,8,3],
      [12,9,11],
      [9,12,10],
      [14,2,4],
      [14,15,13],
      [2,14,13],
      [2,13,17],
      [17,5,2],
      [16,17,13],
      [3,8,0],
      [18,0,8],
      [19,4,1],
      [4,19,14],
      [5,17,9],
      [9,6,5],
      [17,16,20],
      [20,21,17],
      [11,1,7],
      [1,11,19],
      [11,7,0],
      [11,18,12],
      [18,11,0],
      [20,14,21],
      [14,20,15],
      [16,13,15],
      [15,20,16],
      [8,10,12],
      [12,18,8],
      [9,17,21],
      [19,11,21],
      [21,14,19],
      [9,21,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.549,-0.291],[3.705,4.115]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.43,0.517],[4.62,6.96,0.517],[7.97,10.3,0.517]],
    depth: 0.41,
    arch: 0,
    crown: 10.94,
    sill: false,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-56-amsterdam",
  name: "Tweede Laurierdwarsstraat 56 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 56 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01361/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
