// Marnixstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168681",
  origin: [120581.35,488448.67],
  groundHeight: 44.233,
  groundSamplePoints: [[4.622,-1.827],[5.683,0.869],[3.56,-4.522],[5.598,-2.212]],
  groundNapM: 1.243,
  parts: [
  {
    vertices: [
      [-1.247,6.722,-0.55],
      [5.489,4.059,-0.55],
      [5.407,3.851,-0.55],
      [5.308,3.878,-0.55],
      [1.146,-6.685,-0.55],
      [-5.495,-4.068,-0.55],
      [-2.042,-5.429,-0.55],
      [2.201,5.359,-0.55],
      [5.407,3.851,9.97],
      [5.489,4.059,9.97],
      [5.308,3.878,10.076],
      [-5.495,-4.068,9.842],
      [-2.042,-5.429,13.642],
      [2.201,5.359,13.653],
      [-1.247,6.722,9.858],
      [1.146,-6.685,10.073],
    ],
    faces: [
      [7,5,0],
      [3,7,1],
      [1,2,3],
      [3,4,6],
      [6,7,3],
      [5,7,6],
      [9,8,1],
      [2,1,8],
      [8,3,2],
      [3,8,10],
      [11,5,6],
      [6,12,11],
      [7,13,9],
      [9,1,7],
      [11,0,5],
      [0,11,14],
      [0,14,7],
      [13,7,14],
      [3,10,15],
      [15,4,3],
      [15,6,4],
      [6,15,12],
      [11,12,13],
      [13,14,11],
      [8,9,10],
      [12,15,10],
      [13,10,9],
      [13,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.242,-6.723],[5.489,4.059]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.8,0.561],[4.88,6.91,0.561],[7.81,9.84,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[-1.246,6.721],[-5.495,-4.069]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.74,0.561],[4.82,6.81,0.561],[7.71,9.71,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-24-amsterdam",
  name: "Marnixstraat 24 (Amsterdam)",
  description: "Marnixstraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00367/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
