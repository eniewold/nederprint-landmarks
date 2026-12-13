// Zanddwarsstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178149",
  origin: [121767.42,487010.7],
  groundHeight: 43.652,
  groundSamplePoints: [[-4.065,1.602],[-3.472,2.516],[-4.659,0.688],[-4.946,2.174]],
  groundNapM: 0.662,
  parts: [
  {
    vertices: [
      [-1.745,2.694,-0.55],
      [4.71,0.382,-0.55],
      [3.677,-1.35,-0.55],
      [1.774,-0.668,-0.55],
      [0.593,-2.648,-0.55],
      [-4.12,-0.96,-0.55],
      [2.79,1.07,-0.55],
      [1.496,-1.134,-0.55],
      [-2.887,0.937,-0.55],
      [-2.887,0.937,14.122],
      [-4.12,-0.96,10.939],
      [-1.745,2.694,11.101],
      [4.71,0.382,4.424],
      [2.79,1.07,4.452],
      [3.677,-1.35,4.337],
      [0.593,-2.648,12.273],
      [1.66,-0.633,13.977],
      [1.66,-0.633,4.366],
      [2.79,1.07,11.036],
      [1.774,-0.668,13.968],
      [1.774,-0.668,4.365],
      [1.496,-1.134,14.756],
    ],
    faces: [
      [8,4,5],
      [3,0,6],
      [6,1,2],
      [4,8,7],
      [0,3,8],
      [6,2,3],
      [7,8,3],
      [10,8,5],
      [8,10,9],
      [11,0,8],
      [8,9,11],
      [6,13,12],
      [12,1,6],
      [1,12,14],
      [14,2,1],
      [10,5,4],
      [4,15,10],
      [13,18,17],
      [16,17,18],
      [17,16,19],
      [19,20,17],
      [20,19,21],
      [7,3,20],
      [20,21,7],
      [7,21,15],
      [15,4,7],
      [14,3,2],
      [3,14,20],
      [0,11,13],
      [13,6,0],
      [18,13,11],
      [15,21,9],
      [9,10,15],
      [13,17,20],
      [14,12,13],
      [13,20,14],
      [21,19,16],
      [11,9,16],
      [16,18,11],
      [21,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.746,2.694],[-4.121,-0.961]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.49,0.72],[4.57,6.32,0.58],[7.22,8.97,0.58],[9.87,11.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.98,
    sill: true,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "zanddwarsstraat-11-amsterdam",
  name: "Zanddwarsstraat 11 (Amsterdam)",
  description: "Zanddwarsstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03210/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
