// Plantage Badlaan 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171265",
  origin: [122955.67,486325.79],
  groundHeight: 43.556,
  groundSamplePoints: [[-6.208,3.625],[-5.496,4.832],[-6.921,2.418],[-7.113,4.159]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [6.461,-0.516,-0.55],
      [3.642,-5.361,-0.55],
      [-6.474,0.524,-0.55],
      [-3.624,5.351,-0.55],
      [4.865,0.413,-0.55],
      [2.074,-4.448,-0.55],
      [4.865,0.413,14.825],
      [-3.624,5.351,14.84],
      [-6.474,0.524,14.876],
      [2.074,-4.448,14.861],
      [3.642,-5.361,10.939],
      [6.461,-0.516,10.837],
    ],
    faces: [
      [5,0,1],
      [5,2,3],
      [0,5,4],
      [4,5,3],
      [3,7,6],
      [6,4,3],
      [9,2,5],
      [2,9,8],
      [7,3,2],
      [2,8,7],
      [10,5,1],
      [5,10,9],
      [0,11,1],
      [10,1,11],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,11],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.621,5.352],[-6.471,0.525]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,3.81,0.602],[4.89,7.29,0.58],[8.19,10.59,0.58],[11.49,13.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.81,
    sill: true,
    ledge: 4.61,
  },
  {
    line: [[3.645,-5.36],[6.463,-0.515]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.34,0.602],[5.42,7.92,0.58],[8.82,11.32,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-badlaan-10-amsterdam",
  name: "Plantage Badlaan 10 (Amsterdam)",
  description: "Plantage Badlaan 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01395/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004397?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
