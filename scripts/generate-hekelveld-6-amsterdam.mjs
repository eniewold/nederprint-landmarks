// Hekelveld 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180380",
  origin: [121512.78,487886.25],
  groundHeight: 44.027,
  groundSamplePoints: [[3.468,1.045],[2.763,4.248],[4.173,-2.157],[4.494,1.271]],
  groundNapM: 1.037,
  parts: [
  {
    vertices: [
      [3.498,-5.383,-0.55],
      [3.306,-5.446,-0.55],
      [3.37,-5.738,-0.55],
      [-0.93,-7.384,-0.55],
      [-3.39,6.426,-0.55],
      [0.741,7.145,-0.55],
      [-1.02,-6.878,-0.55],
      [-2.685,6.547,-0.55],
      [3.498,-5.383,8.273],
      [0.741,7.145,8.197],
      [-0.947,-6.853,11.812],
      [-0.947,-6.853,8.354],
      [-2.685,6.547,8.254],
      [-2.685,6.547,12.355],
      [-3.39,6.426,13.519],
      [-1.02,-6.878,11.934],
      [-1.02,-6.878,4.105],
      [-0.947,-6.853,4.101],
      [-0.93,-7.384,3.299],
      [3.306,-5.446,3.893],
      [3.306,-5.446,8.276],
      [3.37,-5.738,3.424],
    ],
    faces: [
      [6,2,3],
      [6,4,7],
      [1,5,0],
      [2,6,1],
      [5,1,7],
      [1,6,7],
      [5,9,0],
      [8,0,9],
      [12,13,10],
      [10,11,12],
      [4,14,12],
      [12,7,4],
      [13,12,14],
      [11,16,17],
      [11,10,15],
      [16,11,15],
      [16,4,6],
      [16,15,14],
      [4,16,14],
      [7,12,9],
      [9,5,7],
      [18,6,3],
      [6,18,16],
      [20,17,19],
      [17,20,11],
      [19,1,0],
      [19,8,20],
      [8,19,0],
      [1,19,21],
      [21,2,1],
      [18,3,2],
      [2,21,18],
      [10,13,14],
      [14,15,10],
      [12,11,20],
      [8,9,20],
      [12,20,9],
      [18,21,19],
      [17,16,18],
      [18,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.93,-7.37],[3.56,-5.65]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.54,0.521],[3.73,5.16,0.521],[6.17,7.61,0.521]],
    depth: 0.41,
    arch: 0,
    crown: 8.25,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "hekelveld-6-amsterdam",
  name: "Hekelveld 6 (Amsterdam)",
  description: "Hekelveld 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00189/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003365?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
