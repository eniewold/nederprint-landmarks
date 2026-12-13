// Nieuwe Leliestraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168802",
  origin: [120655.66,487650.85],
  groundHeight: 43.568,
  groundSamplePoints: [[-3.945,-1.416],[-4.658,0.552],[-3.233,-3.384],[-4.933,-1.774]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [4.112,-2.9,-0.55],
      [-1.249,-4.884,-0.55],
      [-4.099,2.986,-0.55],
      [1.241,4.856,-0.55],
      [3.834,-2.147,-0.55],
      [-1.394,-4.486,-0.55],
      [-1.412,3.928,-0.55],
      [-1.412,3.928,9.049],
      [-4.099,2.986,5.838],
      [1.241,4.856,5.879],
      [-1.394,-4.486,9.231],
      [-1.394,-4.486,5.971],
      [-1.249,-4.884,9.504],
      [4.112,-2.9,9.64],
      [3.834,-2.147,9.123],
      [3.834,-2.147,5.797],
      [1.151,-3.348,9.102],
      [1.151,-3.348,9.179],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [4,6,3],
      [0,5,4],
      [6,4,5],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [11,5,1],
      [11,12,10],
      [12,11,1],
      [8,2,5],
      [5,11,8],
      [12,1,0],
      [0,13,12],
      [16,17,14],
      [14,15,16],
      [15,14,13],
      [0,4,15],
      [15,13,0],
      [3,9,15],
      [15,4,3],
      [11,10,16],
      [17,16,10],
      [8,16,7],
      [16,8,11],
      [7,16,15],
      [15,9,7],
      [13,14,17],
      [10,12,17],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.253,4.812],[-4.101,2.979]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.37,0.607],[4.45,5.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.44,
    sill: true,
    ledge: 3.89,
    top: {"center":2.83,"width":4.58,"peak":9.02,"eave":6.29,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.101,2.979],[-1.251,-4.892]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.36,0.624],[4.44,5.78,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-25-amsterdam",
  name: "Nieuwe Leliestraat 25 (Amsterdam)",
  description: "Nieuwe Leliestraat 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00047/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
