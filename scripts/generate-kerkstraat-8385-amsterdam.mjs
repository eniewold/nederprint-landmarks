// Kerkstraat 83–85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177388",
  origin: [120914.85,486430.24],
  groundHeight: 44.687,
  groundSamplePoints: [[-3.85,-3.852],[-5.454,-2.263],[-2.247,-5.442],[-4.59,-4.598]],
  groundNapM: 1.697,
  parts: [
  {
    vertices: [
      [6.06,-0.332,-0.55],
      [0.306,-6.086,-0.55],
      [-6.107,0.271,-0.55],
      [-0.214,6.073,-0.55],
      [1.747,-4.646,-0.55],
      [-2.99,3.34,-0.55],
      [4.233,-2.16,-0.55],
      [4.233,-2.16,13.209],
      [4.233,-2.16,14.209],
      [4.382,-1.209,13.597],
      [6.06,-0.332,12.18],
      [-0.214,6.073,12.076],
      [-6.107,0.271,11.581],
      [0.306,-6.086,11.641],
      [-2.99,3.34,15.135],
      [1.747,-4.646,13.295],
      [1.488,-1.135,15.155],
    ],
    faces: [
      [4,1,2],
      [6,5,3],
      [3,0,6],
      [5,4,2],
      [4,5,6],
      [7,8,9],
      [3,11,0],
      [10,0,11],
      [12,2,1],
      [1,13,12],
      [5,14,11],
      [11,3,5],
      [2,12,5],
      [14,5,12],
      [6,7,4],
      [15,4,7],
      [0,10,6],
      [7,6,10],
      [8,7,10],
      [13,1,4],
      [4,15,13],
      [9,16,7],
      [15,7,16],
      [13,15,16],
      [14,12,16],
      [13,16,12],
      [10,11,9],
      [9,8,10],
      [14,16,11],
      [9,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.107,0.285],[0.307,-6.072]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.35,0.539],[5.43,7.94,0.539],[8.84,11.35,0.539]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.99,
    sill: true,
    ledge: 4.87,
  },
  {
    line: [[6.06,-0.319],[-0.214,6.087]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.36,0.535],[4.44,6.3,0.535],[7.2,9.06,0.535],[9.96,11.82,0.535]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-8385-amsterdam",
  name: "Kerkstraat 83–85 (Amsterdam)",
  description: "Kerkstraat 83–85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00199/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
