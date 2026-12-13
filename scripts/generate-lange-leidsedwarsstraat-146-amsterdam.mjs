// Lange Leidsedwarsstraat 146 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172315",
  origin: [120819.51,486274.33],
  groundHeight: 44.238,
  groundSamplePoints: [[5.955,5.538],[5.234,6.351],[6.675,4.726],[5.169,4.842]],
  groundNapM: 1.248,
  parts: [
  {
    vertices: [
      [-1.12,-3.687,-0.55],
      [-3.774,-1.24,-0.55],
      [-4.273,-0.682,-0.55],
      [2.718,5.564,-0.55],
      [5.599,2.314,-0.55],
      [-2.64,-2.285,-0.55],
      [4.164,3.933,-0.55],
      [-3.774,-1.24,9.295],
      [-2.64,-2.285,11.843],
      [2.718,5.564,8.238],
      [-4.273,-0.682,8.052],
      [-1.12,-3.687,8.397],
      [5.599,2.314,8.236],
      [4.164,3.933,11.854],
    ],
    faces: [
      [3,1,2],
      [5,3,6],
      [6,4,0],
      [3,5,1],
      [5,6,0],
      [7,1,5],
      [5,8,7],
      [2,10,3],
      [9,3,10],
      [10,2,1],
      [1,7,10],
      [11,5,0],
      [5,11,8],
      [6,13,12],
      [12,4,6],
      [12,0,4],
      [0,12,11],
      [3,9,6],
      [13,6,9],
      [11,12,13],
      [13,8,11],
      [7,8,9],
      [9,10,7],
      [13,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.6,2.321],[2.718,5.571]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.29,5.92,0.58],[6.82,8.45,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.09,
    sill: true,
    ledge: 3.73,
  },
  {
    line: [[2.718,5.564],[-4.273,-0.682]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.14,0.557],[4.22,5.8,0.557],[6.7,8.28,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-146-amsterdam",
  name: "Lange Leidsedwarsstraat 146 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 146 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01325/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
