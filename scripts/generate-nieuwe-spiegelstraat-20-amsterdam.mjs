// Nieuwe Spiegelstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176165",
  origin: [121109.94,486424.11],
  groundHeight: 44.109,
  groundSamplePoints: [[4.688,-2.415],[5.599,-0.767],[3.777,-4.063],[5.607,-2.923]],
  groundNapM: 1.119,
  parts: [
  {
    vertices: [
      [-0.657,4.855,-0.55],
      [5.33,1.541,-0.55],
      [1.686,-5.052,-0.55],
      [-5.972,-0.81,-0.55],
      [3.425,-1.905,-0.55],
      [-1.91,3.519,-0.55],
      [5.33,1.541,16.296],
      [-0.657,4.855,16.33],
      [-1.91,3.519,15.307],
      [-1.91,3.519,16.329],
      [-5.972,-0.81,15.292],
      [1.686,-5.052,15.351],
      [3.425,-1.905,15.355],
      [3.425,-1.905,16.291],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,12,11],
      [11,2,4],
      [9,8,12],
      [12,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.685,-5.058],[5.328,1.534]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.9,0.576],[4.09,5.98,0.576],[6.99,8.87,0.576],[9.88,11.77,0.576],[12.78,14.67,0.576]],
    depth: 0.41,
    arch: 0,
    crown: 15.31,
    sill: false,
    ledge: 3.42,
  },
  {
    line: [[-0.659,4.849],[-5.973,-0.815]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.89,0.591],[4.08,5.96,0.591],[6.97,8.84,0.591],[9.85,11.73,0.591],[12.74,14.62,0.591]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-20-amsterdam",
  name: "Nieuwe Spiegelstraat 20 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00400/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
