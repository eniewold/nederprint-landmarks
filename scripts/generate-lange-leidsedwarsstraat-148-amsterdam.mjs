// Lange Leidsedwarsstraat 148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172316",
  origin: [120822.16,486271.36],
  groundHeight: 44.231,
  groundSamplePoints: [[6.174,5.273],[6.888,4.468],[5.46,6.078],[5.388,4.576]],
  groundNapM: 1.241,
  parts: [
  {
    vertices: [
      [-2.514,-2.65,-0.55],
      [-2.275,-2.431,-0.55],
      [-3.652,-0.611,-0.55],
      [2.949,5.285,-0.55],
      [5.805,2.063,-0.55],
      [-1.164,-4.161,-0.55],
      [4.373,3.68,-0.55],
      [-1.164,-4.161,8.241],
      [5.805,2.063,8.033],
      [2.949,5.285,7.92],
      [-3.652,-0.611,7.729],
      [4.373,3.68,11.298],
      [-2.514,-2.65,11.307],
      [-2.275,-2.431,11.306],
    ],
    faces: [
      [2,3,6],
      [1,4,5],
      [5,0,1],
      [1,2,6],
      [4,1,6],
      [8,5,4],
      [5,8,7],
      [2,10,3],
      [9,3,10],
      [3,9,6],
      [11,6,9],
      [7,0,5],
      [0,7,12],
      [6,11,8],
      [8,4,6],
      [0,12,13],
      [13,1,0],
      [10,2,1],
      [1,13,10],
      [13,12,7],
      [7,8,11],
      [11,13,7],
      [11,9,13],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.806,2.07],[2.95,5.291]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.37,0.72],[4.45,5.99,0.58],[6.84,8.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.8,
    sill: true,
    ledge: 3.61,
  },
  {
    line: [[-1.164,-4.161],[5.805,2.063]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.71,0.556],[5.79,8.19,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-148-amsterdam",
  name: "Lange Leidsedwarsstraat 148 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 148 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01324/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
