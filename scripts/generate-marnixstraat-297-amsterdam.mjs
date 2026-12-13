// Marnixstraat 297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169797",
  origin: [120232.7,487494.2],
  groundHeight: 44.41,
  groundSamplePoints: [[-7.63,2.145],[-8.047,1.09],[-7.213,3.2],[-8.606,2.532]],
  groundNapM: 1.42,
  parts: [
  {
    vertices: [
      [7.087,0.521,-0.55],
      [5.608,-3.813,-0.55],
      [-7.205,-0.471,-0.55],
      [-5.536,3.749,-0.55],
      [-0.555,2.475,-0.55],
      [-2.271,-1.758,-0.55],
      [-0.555,2.475,16.173],
      [-0.555,2.475,15.896],
      [-2.271,-1.758,15.863],
      [-2.271,-1.758,16.148],
      [-5.536,3.749,15.315],
      [-7.205,-0.471,15.287],
      [5.608,-3.813,15.252],
      [7.087,0.521,15.307],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,4],
      [7,4,10],
      [11,2,5],
      [5,8,11],
      [11,3,2],
      [3,11,10],
      [12,5,1],
      [8,12,9],
      [5,12,8],
      [0,13,12],
      [12,1,0],
      [7,6,13],
      [0,4,13],
      [7,13,4],
      [8,7,10],
      [10,11,8],
      [9,12,6],
      [13,6,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.54,3.759],[-7.209,-0.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.29,0.58],[7.19,9.08,0.58],[9.98,11.88,0.58],[12.78,14.67,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.31,
    sill: true,
    ledge: 3.84,
  },
  {
    line: [[7.083,0.53],[-5.54,3.759]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.34,0.536],[4.42,6.33,0.536],[7.23,9.14,0.536],[10.04,11.96,0.536],[12.86,14.77,0.536]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.603,-3.804],[7.083,0.53]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.21,0.72],[5.29,7.81,0.58],[8.71,11.22,0.58],[12.12,14.64,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-297-amsterdam",
  name: "Marnixstraat 297 (Amsterdam)",
  description: "Marnixstraat 297 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00163/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
