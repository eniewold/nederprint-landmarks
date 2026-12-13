// Grote Bickersstraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175943",
  origin: [121083.7,488683.68],
  groundHeight: 44.446,
  groundSamplePoints: [[5.585,-0.488],[5.68,0.662],[5.49,-1.639],[6.632,-0.574]],
  groundNapM: 1.456,
  parts: [
  {
    vertices: [
      [-3.951,0.208,-0.55],
      [-3.855,1.88,-0.55],
      [-4.159,1.885,-0.55],
      [-4.107,2.648,-0.55],
      [4.431,1.926,-0.55],
      [4.05,-2.676,-0.55],
      [-4.413,-1.908,-0.55],
      [-4.269,0.237,-0.55],
      [4.227,-0.53,-0.55],
      [-4.413,-1.908,10.793],
      [4.05,-2.676,10.819],
      [-4.107,2.648,10.536],
      [-4.159,1.885,11.674],
      [-3.855,1.88,11.643],
      [-4.269,0.237,14.132],
      [4.431,1.926,10.496],
      [4.227,-0.53,14.163],
      [-3.951,0.208,14.133],
    ],
    faces: [
      [1,2,3],
      [1,4,8],
      [0,5,6],
      [6,7,0],
      [4,1,3],
      [5,0,8],
      [0,1,8],
      [9,6,5],
      [5,10,9],
      [11,3,2],
      [2,12,11],
      [13,2,1],
      [2,13,12],
      [9,7,6],
      [7,9,14],
      [3,11,15],
      [15,4,3],
      [8,16,10],
      [10,5,8],
      [4,15,8],
      [16,8,15],
      [7,14,0],
      [17,0,14],
      [13,1,0],
      [0,17,13],
      [17,14,9],
      [17,10,16],
      [10,17,9],
      [11,12,13],
      [16,15,13],
      [13,17,16],
      [11,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.05,-2.678],[4.43,1.924]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.25,0.65],[9.26,10.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.58,
    sill: false,
    ledge: 3.23,
    top: {"center":2.31,"width":3.54,"peak":13.97,"eave":11.43,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.107,2.646],[-4.412,-1.911]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.25,0.65],[9.26,10.93,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-53-amsterdam",
  name: "Grote Bickersstraat 53 (Amsterdam)",
  description: "Grote Bickersstraat 53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
