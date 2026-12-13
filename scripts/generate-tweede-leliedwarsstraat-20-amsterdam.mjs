// Tweede Leliedwarsstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169917",
  origin: [120523.29,487585.11],
  groundHeight: 43.696,
  groundSamplePoints: [[3.883,1.383],[3.337,2.914],[4.43,-0.147],[4.872,1.737]],
  groundNapM: 0.706,
  parts: [
  {
    vertices: [
      [3.708,-2.14,-0.55],
      [-1.503,-4.001,-0.55],
      [-3.716,2.11,-0.55],
      [1.523,3.981,-0.55],
      [0.049,3.454,-0.55],
      [2.557,-2.552,-0.55],
      [1.523,3.981,7.458],
      [0.049,3.454,11.957],
      [-1.503,-4.001,11.973],
      [2.557,-2.552,11.908],
      [3.708,-2.14,8.393],
      [-3.716,2.11,12.018],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,1,5],
      [1,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,7],
      [7,4,2],
      [10,5,0],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.705,-2.131],[1.519,3.99]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.1,0.665],[4.29,6.01,0.65],[6.86,8.58,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-leliedwarsstraat-20-amsterdam",
  name: "Tweede Leliedwarsstraat 20 (Amsterdam)",
  description: "Tweede Leliedwarsstraat 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00230/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002587?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
