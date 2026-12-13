// Vinkenstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176519",
  origin: [120936.77,488372.97],
  groundHeight: 43.859,
  groundSamplePoints: [[3.18,-2.948],[4.389,-1.635],[1.971,-4.262],[3.952,-3.659]],
  groundNapM: 0.869,
  parts: [
  {
    vertices: [
      [-0.231,-4.649,-0.55],
      [-4.614,-0.546,-0.55],
      [0.258,4.661,-0.55],
      [4.603,0.605,-0.55],
      [-0.974,-3.955,-0.55],
      [-3.39,-1.693,-0.55],
      [1.338,3.654,-0.55],
      [3.923,1.241,-0.55],
      [3.923,1.241,15.454],
      [1.338,3.654,15.504],
      [-4.614,-0.546,11.525],
      [-3.39,-1.693,15.555],
      [-0.231,-4.649,12.414],
      [4.603,0.605,12.617],
      [0.258,4.661,11.956],
      [-0.974,-3.955,15.508],
    ],
    faces: [
      [6,5,1],
      [1,2,6],
      [4,7,3],
      [3,0,4],
      [7,5,6],
      [5,7,4],
      [6,9,8],
      [8,7,6],
      [10,1,5],
      [5,11,10],
      [3,13,12],
      [12,0,3],
      [10,2,1],
      [2,10,14],
      [7,8,13],
      [13,3,7],
      [12,4,0],
      [4,12,15],
      [2,14,6],
      [9,6,14],
      [15,5,4],
      [5,15,11],
      [9,14,10],
      [10,11,9],
      [12,13,15],
      [8,15,13],
      [8,9,11],
      [11,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.604,0.593],[0.259,4.65]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.6,0.629],[4.68,6.92,0.58],[7.82,10.06,0.58],[10.96,13.2,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.12,
    sill: true,
    ledge: 4.4,
  },
  {
    line: [[-0.231,-4.661],[4.604,0.593]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.84,0.55],[4.92,7.13,0.55],[8.03,10.24,0.55],[11.14,13.35,0.55]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-57-amsterdam",
  name: "Vinkenstraat 57 (Amsterdam)",
  description: "Vinkenstraat 57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00227/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
