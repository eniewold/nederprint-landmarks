// Marnixstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172069",
  origin: [120577.1,488437.88],
  groundHeight: 44.238,
  groundSamplePoints: [[4.623,-1.825],[3.56,-4.524],[5.685,0.874],[5.6,-2.21]],
  groundNapM: 1.248,
  parts: [
  {
    vertices: [
      [1.241,-6.727,-0.55],
      [-5.495,-4.065,-0.55],
      [-1.245,6.722,-0.55],
      [5.492,4.068,-0.55],
      [2.213,5.358,-0.55],
      [-2.038,-5.431,-0.55],
      [5.492,4.068,9.962],
      [2.213,5.358,13.629],
      [-5.495,-4.065,9.84],
      [-2.038,-5.431,13.629],
      [1.241,-6.727,9.96],
      [-1.245,6.722,9.84],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.241,-6.728],[5.492,4.067]],
    margin: 0.44,
    bays: 5,
    entrance: 3,
    storeys: [[0.25,3.51,0.562],[4.59,6.62,0.562],[7.52,9.55,0.562]],
    depth: 0.41,
    arch: 0,
    crown: 10.47,
    sill: true,
    ledge: 4.31,
  },
  {
    line: [[-1.245,6.721],[-5.494,-4.065]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.74,0.561],[4.82,6.81,0.561],[7.71,9.7,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-26-amsterdam",
  name: "Marnixstraat 26 (Amsterdam)",
  description: "Marnixstraat 26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00364/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
