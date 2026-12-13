// Vinkenstraat 68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177660",
  origin: [120969.25,488363.9],
  groundHeight: 43.824,
  groundSamplePoints: [[3.576,3.792],[4.4,3.012],[2.752,4.571],[4.298,4.555]],
  groundNapM: 0.834,
  parts: [
  {
    vertices: [
      [1.0,4.382,-0.55],
      [4.296,1.263,-0.55],
      [-1.042,-4.299,-0.55],
      [-4.312,-1.401,-0.55],
      [-2.871,-2.676,-0.55],
      [2.52,2.943,-0.55],
      [2.52,2.943,12.09],
      [1.0,4.382,8.785],
      [4.296,1.263,8.455],
      [-4.312,-1.401,9.014],
      [-2.871,-2.676,12.049],
      [-1.042,-4.299,8.415],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.312,-1.412],[-1.041,-4.31]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72],[4.58,6.41,0.58],[7.31,9.14,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.78,
    sill: true,
    ledge: 4.02,
    top: {"center":2.19,"width":3.29,"peak":14.29,"eave":9.63,"form":"hals","depth":0.17},
  },
  {
    line: [[4.297,1.252],[1.0,4.37]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.42,0.72],[4.5,6.27,0.58],[7.17,8.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-68-amsterdam",
  name: "Vinkenstraat 68 (Amsterdam)",
  description: "Vinkenstraat 68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00074/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
