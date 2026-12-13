// Grote Bickersstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167842",
  origin: [121080.5,488648.82],
  groundHeight: 44.604,
  groundSamplePoints: [[-0.333,-4.255],[1.797,-4.431],[-2.464,-4.08],[-0.42,-5.302]],
  groundNapM: 1.614,
  parts: [
  {
    vertices: [
      [4.039,-3.258,-0.55],
      [-4.485,-2.556,-0.55],
      [-4.111,3.237,-0.55],
      [4.545,2.558,-0.55],
      [4.287,-0.405,-0.55],
      [-4.296,0.36,-0.55],
      [-4.296,0.36,13.813],
      [-4.485,-2.556,11.266],
      [-4.111,3.237,11.122],
      [4.545,2.558,11.146],
      [4.287,-0.405,13.923],
      [4.039,-3.258,11.425],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.039,-3.261],[4.544,2.555]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.621],[3.96,5.7,0.621],[6.71,8.44,0.621],[9.45,11.19,0.621]],
    depth: 0.41,
    arch: 0,
    crown: 11.83,
    sill: false,
    ledge: 3.29,
    top: {"center":2.92,"width":4.76,"peak":14.22,"eave":11.68,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.484,-2.559],[4.039,-3.261]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.75,0.51],[3.94,5.64,0.51],[6.65,8.36,0.51],[9.37,11.07,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-33-amsterdam",
  name: "Grote Bickersstraat 33 (Amsterdam)",
  description: "Grote Bickersstraat 33 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00079/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
