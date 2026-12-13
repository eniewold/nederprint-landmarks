// Runstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174941",
  origin: [120665.17,486892.24],
  groundHeight: 44.449,
  groundSamplePoints: [[0.262,5.598],[-0.808,5.658],[1.332,5.537],[0.321,6.646]],
  groundNapM: 1.459,
  parts: [
  {
    vertices: [
      [1.947,-4.403,-0.55],
      [-2.331,-4.128,-0.55],
      [-1.954,4.355,-0.55],
      [2.325,4.114,-0.55],
      [2.023,-2.681,-0.55],
      [-2.261,-2.547,-0.55],
      [0.178,4.235,-0.55],
      [0.178,4.235,9.763],
      [-1.954,4.355,6.486],
      [-2.261,-2.547,3.155],
      [-2.261,-2.547,7.016],
      [-0.362,-2.607,3.218],
      [-0.362,-2.607,9.93],
      [2.325,4.114,6.559],
      [2.023,-2.681,6.377],
      [2.023,-2.681,3.297],
      [-2.331,-4.128,3.213],
      [1.947,-4.403,3.361],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [4,6,3],
      [5,4,1],
      [6,4,5],
      [2,8,6],
      [7,6,8],
      [9,2,5],
      [9,10,8],
      [2,9,8],
      [10,9,11],
      [11,12,10],
      [6,7,13],
      [13,3,6],
      [3,13,15],
      [15,4,3],
      [14,15,13],
      [9,5,1],
      [1,16,9],
      [16,1,0],
      [0,17,16],
      [14,11,15],
      [11,14,12],
      [4,15,0],
      [17,0,15],
      [10,12,7],
      [7,8,10],
      [13,7,12],
      [12,14,13],
      [9,16,11],
      [17,15,11],
      [17,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.325,4.129],[-1.954,4.371]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,6.65,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.29,
    sill: true,
    ledge: 4.43,
    top: {"center":2.14,"width":3.21,"peak":10.54,"eave":7.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-29-amsterdam",
  name: "Runstraat 29 (Amsterdam)",
  description: "Runstraat 29 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03419/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
