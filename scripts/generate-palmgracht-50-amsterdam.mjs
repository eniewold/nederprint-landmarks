// Palmgracht 50 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172571",
  origin: [120687.68,488379.81],
  groundHeight: 43.613,
  groundSamplePoints: [[1.275,-5.623],[2.38,-5.359],[0.171,-5.888],[1.519,-6.645]],
  groundNapM: 0.623,
  parts: [
  {
    vertices: [
      [3.171,-3.77,-0.55],
      [-1.247,-4.829,-0.55],
      [-3.21,3.39,-0.55],
      [-0.23,4.102,-0.55],
      [-0.487,5.178,-0.55],
      [0.951,5.523,-0.55],
      [-0.998,3.92,-0.55],
      [0.982,-4.295,-0.55],
      [-0.23,4.102,13.374],
      [-0.998,3.92,14.165],
      [-0.487,5.178,13.381],
      [0.951,5.523,11.9],
      [3.171,-3.77,11.834],
      [-3.21,3.39,12.099],
      [-1.247,-4.829,12.008],
      [0.982,-4.295,14.09],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [7,6,3],
      [0,3,5],
      [1,6,7],
      [6,9,8],
      [8,3,6],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,12],
      [12,0,5],
      [2,13,6],
      [9,6,13],
      [14,1,7],
      [7,15,14],
      [14,2,1],
      [2,14,13],
      [12,7,0],
      [7,12,15],
      [15,9,14],
      [13,14,9],
      [8,9,15],
      [11,10,8],
      [15,12,8],
      [11,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.248,-4.839],[3.17,-3.782]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[4.12,6.01,0.65],[7.02,8.9,0.65],[9.91,11.8,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.44,
    sill: false,
    ledge: 3.45,
    top: {"center":2.27,"width":3.46,"peak":15.64,"eave":12.29,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.23,4.092],[-3.211,3.38]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72],[4.2,6.16,0.65],[7.17,9.14,0.65],[10.15,12.11,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-50-amsterdam",
  name: "Palmgracht 50 (Amsterdam)",
  description: "Palmgracht 50 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00772/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
