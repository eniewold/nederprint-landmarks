// Eerste Looiersdwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170123",
  origin: [120510.59,486936.8],
  groundHeight: 43.561,
  groundSamplePoints: [[3.647,2.135],[2.751,4.203],[4.543,0.066],[4.61,2.552]],
  groundNapM: 0.571,
  parts: [
  {
    vertices: [
      [4.2,-2.551,-0.55],
      [-1.547,-5.383,-0.55],
      [-3.421,-1.057,-0.55],
      [-1.785,-0.25,-0.55],
      [-3.495,3.697,-0.55],
      [0.617,5.723,-0.55],
      [2.95,-3.167,-0.55],
      [-0.766,5.041,-0.55],
      [-1.785,-0.25,12.715],
      [-3.421,-1.057,12.725],
      [-3.495,3.697,12.749],
      [-1.547,-5.383,12.688],
      [-0.766,5.041,12.731],
      [2.95,-3.167,12.66],
      [4.2,-2.551,9.693],
      [0.617,5.723,9.45],
    ],
    faces: [
      [3,6,1],
      [1,2,3],
      [3,4,7],
      [3,5,0],
      [6,3,0],
      [5,3,7],
      [2,9,8],
      [8,3,2],
      [8,4,3],
      [4,8,10],
      [11,2,1],
      [2,11,9],
      [4,10,12],
      [12,7,4],
      [13,1,6],
      [1,13,11],
      [5,15,0],
      [14,0,15],
      [7,12,15],
      [15,5,7],
      [14,6,0],
      [6,14,13],
      [9,11,8],
      [12,10,8],
      [13,8,11],
      [13,12,8],
      [15,12,14],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.2,-2.539],[0.616,5.735]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.59,0.653],[4.22,6.43,0.65],[7.44,9.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.57,
    sill: false,
    ledge: 3.83,
  },
  {
    line: [[-3.496,3.709],[-1.786,-0.238]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.99,0.72],[4.18,6.13,0.65],[7.14,9.08,0.65],[10.09,12.04,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-looiersdwarsstraat-6-amsterdam",
  name: "Eerste Looiersdwarsstraat 6 (Amsterdam)",
  description: "Eerste Looiersdwarsstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00517/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
