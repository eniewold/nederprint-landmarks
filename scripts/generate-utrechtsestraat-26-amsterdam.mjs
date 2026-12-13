// Utrechtsestraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178971",
  origin: [121671.05,486413.11],
  groundHeight: 44.51,
  groundSamplePoints: [[-3.423,-0.954],[-3.915,0.867],[-2.932,-2.774],[-4.437,-1.228]],
  groundNapM: 1.52,
  parts: [
  {
    vertices: [
      [-3.101,3.028,-0.55],
      [1.349,4.132,-0.55],
      [2.95,-3.133,-0.55],
      [-1.136,-4.255,-0.55],
      [-0.82,3.594,-0.55],
      [1.065,-3.651,-0.55],
      [-0.82,3.594,12.805],
      [-3.101,3.028,10.622],
      [1.349,4.132,10.59],
      [-1.136,-4.255,10.549],
      [1.065,-3.651,12.669],
      [2.95,-3.133,10.733],
    ],
    faces: [
      [3,0,4],
      [4,1,2],
      [4,5,3],
      [5,4,2],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.948,-3.122],[1.348,4.144]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.57,4.09,0.57],[4.85,7.07,0.57],[7.97,10.18,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.1,
    sill: true,
    ledge: 4.57,
  },
  {
    line: [[-3.103,3.039],[-1.137,-4.243]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.02,0.577],[5.1,7.29,0.577],[8.19,10.38,0.577]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-26-amsterdam",
  name: "Utrechtsestraat 26 (Amsterdam)",
  description: "Utrechtsestraat 26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02340/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
