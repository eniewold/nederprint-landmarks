// Korte Leidsedwarsstraat 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172203",
  origin: [120793.38,486234.25],
  groundHeight: 43.977,
  groundSamplePoints: [[4.402,4.293],[4.884,3.696],[3.921,4.89],[5.22,4.952]],
  groundNapM: 0.987,
  parts: [
  {
    vertices: [
      [-2.223,-4.552,-0.55],
      [-4.457,-2.367,-0.55],
      [2.39,4.635,-0.55],
      [4.359,2.285,-0.55],
      [-1.403,-3.7,-0.55],
      [-3.511,-1.399,-0.55],
      [-3.511,-1.399,11.008],
      [-3.511,-1.399,2.558],
      [-1.403,-3.7,2.733],
      [-1.403,-3.7,11.049],
      [-4.457,-2.367,2.525],
      [2.39,4.635,10.897],
      [4.359,2.285,10.939],
      [-2.223,-4.552,2.705],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [10,1,0],
      [0,13,10],
      [4,8,13],
      [13,0,4],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.314,2.252],[2.389,4.64]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.45,3.89,0.72],[4.76,6.91,0.58],[7.81,9.95,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.87,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-72-amsterdam",
  name: "Korte Leidsedwarsstraat 72 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 72 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01545/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
