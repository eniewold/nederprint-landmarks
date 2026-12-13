// Prinseneiland 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176917",
  origin: [121004.48,488759.02],
  groundHeight: 44.375,
  groundSamplePoints: [[0.312,4.232],[2.437,4.15],[-1.813,4.315],[0.352,5.282]],
  groundNapM: 1.385,
  parts: [
  {
    vertices: [
      [-3.99,3.051,-0.55],
      [4.51,2.721,-0.55],
      [3.974,-3.061,-0.55],
      [-4.511,-2.718,-0.55],
      [-4.242,0.262,-0.55],
      [4.243,-0.146,-0.55],
      [-3.99,3.051,3.501],
      [-4.242,0.262,6.582],
      [4.51,2.721,3.457],
      [4.243,-0.146,6.622],
      [-4.511,-2.718,4.27],
      [3.974,-3.061,4.36],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.511,-2.721],[3.973,-3.064]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.01,0.506]],
    depth: 0.41,
    arch: 0,
    crown: 4.65,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.991,3.049],[-4.511,-2.721]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.98,0.617]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.509,2.718],[-3.991,3.049]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.37,0.507]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-4-12176917-amsterdam",
  name: "Prinseneiland 4 (Amsterdam)",
  description: "Prinseneiland 4 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00649/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
