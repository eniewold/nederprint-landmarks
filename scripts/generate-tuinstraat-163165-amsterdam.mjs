// Tuinstraat 163–165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174044",
  origin: [120517.02,487760.68],
  groundHeight: 43.55,
  groundSamplePoints: [[2.247,-6.846],[4.452,-6.059],[0.042,-7.633],[2.6,-7.835]],
  groundNapM: 0.56,
  parts: [
  {
    vertices: [
      [-2.613,-7.159,-0.55],
      [-6.177,3.899,-0.55],
      [-6.156,3.998,-0.55],
      [2.616,7.129,-0.55],
      [6.207,-4.011,-0.55],
      [5.65,-2.284,-0.55],
      [-3.35,-4.873,-0.55],
      [5.65,-2.284,11.38],
      [5.65,-2.284,6.806],
      [2.616,7.129,11.454],
      [6.207,-4.011,6.669],
      [-6.156,3.998,11.419],
      [-6.177,3.899,11.418],
      [-3.35,-4.873,6.982],
      [-3.35,-4.873,11.35],
      [-2.613,-7.159,6.8],
    ],
    faces: [
      [1,2,3],
      [5,4,0],
      [5,6,1],
      [1,3,5],
      [6,5,0],
      [3,9,8],
      [8,5,3],
      [7,8,9],
      [5,8,10],
      [10,4,5],
      [12,2,1],
      [2,12,11],
      [2,11,3],
      [9,3,11],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [7,13,8],
      [13,7,14],
      [10,0,4],
      [0,10,15],
      [15,6,0],
      [6,15,13],
      [11,12,9],
      [7,9,12],
      [14,7,12],
      [10,8,15],
      [13,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.613,7.139],[-6.16,4.009]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.666],[3.85,5.48,0.65],[6.49,8.11,0.65],[9.12,10.74,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.38,
    sill: false,
    ledge: 3.18,
  },
  {
    line: [[-2.617,-7.149],[6.204,-4.001]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.07,0.668],[4.26,6.05,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-163165-amsterdam",
  name: "Tuinstraat 163–165 (Amsterdam)",
  description: "Tuinstraat 163–165 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00979/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
