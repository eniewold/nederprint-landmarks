// Vinkenstraat 76 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167788",
  origin: [120944.05,488385.7],
  groundHeight: 43.921,
  groundSamplePoints: [[-2.633,-2.996],[-0.447,-5.032],[-4.82,-0.96],[-3.349,-3.764]],
  groundNapM: 0.931,
  parts: [
  {
    vertices: [
      [-6.087,2.074,-0.55],
      [-2.238,6.167,-0.55],
      [0.464,3.643,-0.55],
      [0.123,3.276,-0.55],
      [6.157,-2.357,-0.55],
      [2.658,-6.069,-0.55],
      [-5.138,1.192,-0.55],
      [-5.586,2.606,-0.55],
      [-5.586,2.606,12.203],
      [-6.087,2.074,12.098],
      [-2.238,6.167,14.271],
      [-5.586,2.606,14.196],
      [2.658,-6.069,14.145],
      [6.157,-2.357,14.224],
      [0.123,3.276,14.251],
      [0.464,3.643,14.259],
      [-5.138,1.192,12.408],
      [-5.138,1.192,14.18],
    ],
    faces: [
      [6,0,7],
      [3,1,2],
      [3,4,5],
      [3,6,7],
      [1,3,7],
      [6,3,5],
      [9,7,0],
      [7,9,8],
      [8,1,7],
      [8,11,10],
      [1,8,10],
      [4,13,12],
      [12,5,4],
      [3,14,13],
      [13,4,3],
      [2,15,14],
      [14,3,2],
      [1,10,15],
      [15,2,1],
      [11,8,16],
      [16,17,11],
      [9,0,6],
      [6,16,9],
      [16,6,5],
      [16,12,17],
      [12,16,5],
      [16,8,9],
      [10,11,14],
      [14,15,10],
      [12,13,14],
      [17,14,11],
      [12,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.086,2.064],[2.659,-6.08]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.66,0.66],[3.85,5.5,0.65],[6.51,8.16,0.65],[9.17,10.82,0.65],[11.83,13.48,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.12,
    sill: false,
    ledge: 3.18,
  },
  {
    line: [[2.659,-6.08],[6.157,-2.368]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.555],[3.85,5.5,0.555],[6.51,8.16,0.555],[9.17,10.82,0.555],[11.83,13.48,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-76-amsterdam",
  name: "Vinkenstraat 76 (Amsterdam)",
  description: "Vinkenstraat 76 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00227/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
