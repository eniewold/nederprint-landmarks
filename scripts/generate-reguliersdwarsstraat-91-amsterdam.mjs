// Reguliersdwarsstraat 91 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179390",
  origin: [121388.12,486581.78],
  groundHeight: 43.717,
  groundSamplePoints: [[-1.057,-4.949],[0.148,-5.228],[-1.294,-5.971],[-2.499,-5.692]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [1.658,-4.188,-0.55],
      [-3.161,-3.068,-0.55],
      [-1.713,4.2,-0.55],
      [3.227,2.993,-0.55],
      [0.65,-3.953,-0.55],
      [-0.905,-3.591,-0.55],
      [0.655,3.622,-0.55],
      [1.922,-2.982,-0.55],
      [-3.161,-3.068,12.471],
      [-0.905,-3.591,16.406],
      [0.655,3.622,16.408],
      [-1.713,4.2,12.266],
      [3.227,2.993,12.233],
      [0.65,-3.953,13.887],
      [1.658,-4.188,14.015],
      [1.922,-2.982,12.251],
      [1.922,-2.982,13.763],
      [0.885,-3.275,13.751],
    ],
    faces: [
      [6,1,2],
      [6,3,7],
      [7,0,4],
      [1,6,5],
      [5,6,7],
      [5,7,4],
      [8,1,5],
      [5,9,8],
      [2,11,6],
      [10,6,11],
      [6,10,12],
      [12,3,6],
      [11,2,1],
      [1,8,11],
      [13,4,0],
      [0,14,13],
      [15,16,14],
      [0,7,15],
      [15,14,0],
      [3,12,7],
      [15,7,12],
      [15,17,16],
      [13,5,4],
      [5,13,9],
      [10,8,9],
      [8,10,11],
      [14,16,17],
      [17,13,14],
      [12,10,17],
      [17,15,12],
      [9,13,17],
      [9,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.161,-3.074],[1.658,-4.193]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.78,0.538],[4.86,7.02,0.538],[7.92,10.09,0.538],[10.99,13.16,0.538]],
    depth: 0.41,
    arch: 0,
    crown: 13.8,
    sill: true,
    ledge: 4.3,
    top: {"center":2.47,"width":3.87,"peak":17.86,"eave":13.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-91-amsterdam",
  name: "Reguliersdwarsstraat 91 (Amsterdam)",
  description: "Reguliersdwarsstraat 91 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01707/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
