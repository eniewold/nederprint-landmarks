// Leidsekruisstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172384",
  origin: [120815.07,486338.29],
  groundHeight: 44.013,
  groundSamplePoints: [[4.988,-5.455],[3.483,-6.822],[6.493,-4.087],[5.694,-6.232]],
  groundNapM: 1.023,
  parts: [
  {
    vertices: [
      [7.089,-1.727,-0.55],
      [1.07,-7.195,-0.55],
      [-7.048,1.883,-0.55],
      [-1.173,7.138,-0.55],
      [-6.411,1.171,-0.55],
      [1.661,-6.66,-0.55],
      [4.107,-4.438,-0.55],
      [-3.965,4.641,-0.55],
      [-1.173,7.138,3.996],
      [-3.965,4.641,5.173],
      [7.089,-1.727,3.785],
      [-6.411,1.171,8.913],
      [-6.411,1.171,3.787],
      [1.07,-7.195,8.981],
      [4.107,-4.438,5.051],
      [-7.048,1.883,3.796],
      [1.661,-6.66,3.951],
      [1.661,-6.66,8.273],
    ],
    faces: [
      [4,5,1],
      [4,2,7],
      [6,3,0],
      [5,4,6],
      [6,4,7],
      [3,6,7],
      [7,9,8],
      [8,3,7],
      [3,8,10],
      [10,0,3],
      [12,4,1],
      [12,13,11],
      [13,12,1],
      [10,6,0],
      [6,10,14],
      [2,15,7],
      [9,7,15],
      [12,2,4],
      [2,12,15],
      [16,1,5],
      [16,17,13],
      [1,16,13],
      [12,11,17],
      [17,16,12],
      [16,5,6],
      [6,14,16],
      [8,9,14],
      [14,10,8],
      [11,13,17],
      [15,12,9],
      [14,9,12],
      [16,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.07,-7.19],[7.09,-1.721]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.43,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 4.07,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-8-amsterdam",
  name: "Leidsekruisstraat 8 (Amsterdam)",
  description: "Leidsekruisstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01340/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
