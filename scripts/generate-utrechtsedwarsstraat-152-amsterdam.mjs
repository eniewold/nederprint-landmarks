// Utrechtsedwarsstraat 152 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182271",
  origin: [121933.63,486109.84],
  groundHeight: 44.173,
  groundSamplePoints: [[2.215,-7.262],[0.743,-7.711],[3.686,-6.812],[2.521,-8.266]],
  groundNapM: 1.183,
  parts: [
  {
    vertices: [
      [4.764,-5.071,-0.55],
      [-1.123,-6.868,-0.55],
      [-4.773,5.088,-0.55],
      [1.115,6.879,-0.55],
      [2.181,-5.859,-0.55],
      [-4.345,5.217,-0.55],
      [1.183,6.659,-0.55],
      [2.181,-5.859,13.634],
      [4.764,-5.071,10.227],
      [-4.773,5.088,9.446],
      [-1.123,-6.868,9.363],
      [1.115,6.879,9.967],
      [-4.345,5.217,9.998],
      [1.183,6.659,10.027],
      [1.183,6.659,10.268],
      [1.002,6.608,10.264],
      [-0.752,3.442,13.588],
    ],
    faces: [
      [5,1,2],
      [5,3,6],
      [6,0,4],
      [1,5,4],
      [5,6,4],
      [8,4,0],
      [4,8,7],
      [10,2,1],
      [2,10,9],
      [5,12,11],
      [11,3,5],
      [2,9,5],
      [12,5,9],
      [10,1,4],
      [4,7,10],
      [13,14,15],
      [6,13,0],
      [8,0,13],
      [3,11,6],
      [13,6,11],
      [14,13,11],
      [10,7,16],
      [16,12,9],
      [9,10,16],
      [16,7,8],
      [13,15,16],
      [16,8,13],
      [12,16,15],
      [14,11,15],
      [12,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.116,6.877],[-4.772,5.086]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.86,0.644],[4.94,7.01,0.58],[7.91,9.98,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.62,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[-1.123,-6.869],[4.764,-5.072]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.91,0.644],[4.99,7.1,0.58],[8.0,10.11,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-152-amsterdam",
  name: "Utrechtsedwarsstraat 152 (Amsterdam)",
  description: "Utrechtsedwarsstraat 152 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01778/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
