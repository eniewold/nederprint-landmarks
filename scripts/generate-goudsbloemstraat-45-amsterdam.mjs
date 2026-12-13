// Goudsbloemstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176376",
  origin: [120854.01,488225.83],
  groundHeight: 43.385,
  groundSamplePoints: [[-3.433,-0.749],[-2.865,-3.206],[-4.001,1.709],[-4.456,-0.985]],
  groundNapM: 0.395,
  parts: [
  {
    vertices: [
      [-0.982,-5.349,-0.55],
      [-3.255,4.482,-0.55],
      [0.947,5.329,-0.55],
      [3.277,-4.321,-0.55],
      [-2.252,4.684,-0.55],
      [-2.984,3.311,-0.55],
      [-0.982,-5.349,14.783],
      [3.277,-4.321,14.825],
      [-2.252,4.684,12.211],
      [-3.255,4.482,11.958],
      [-2.252,4.684,14.695],
      [-2.009,3.679,12.228],
      [-2.009,3.679,14.705],
      [-2.984,3.311,14.696],
      [-2.984,3.311,11.976],
      [0.947,5.329,14.727],
    ],
    faces: [
      [5,2,3],
      [3,0,5],
      [5,1,4],
      [2,5,4],
      [6,0,3],
      [3,7,6],
      [1,9,4],
      [8,4,9],
      [10,8,11],
      [11,12,10],
      [14,5,0],
      [14,6,13],
      [6,14,0],
      [9,1,5],
      [5,14,9],
      [8,10,15],
      [2,4,8],
      [8,15,2],
      [2,15,3],
      [7,3,15],
      [14,13,11],
      [12,11,13],
      [8,9,11],
      [14,11,9],
      [15,10,12],
      [6,7,12],
      [12,13,6],
      [15,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.948,5.318],[-3.254,4.471]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.85,0.72],[4.04,5.86,0.65],[6.87,8.68,0.65],[9.69,11.51,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.15,
    sill: false,
    ledge: 3.37,
    top: {"center":2.14,"width":3.21,"peak":14.74,"eave":12.0,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.254,4.471],[-0.982,-5.36]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.77,0.592],[3.96,5.72,0.592],[6.73,8.49,0.592],[9.5,11.26,0.592],[12.27,14.03,0.592]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-45-amsterdam",
  name: "Goudsbloemstraat 45 (Amsterdam)",
  description: "Goudsbloemstraat 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01500/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
