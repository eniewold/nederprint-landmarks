// Torensteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175930",
  origin: [121132.27,487513.25],
  groundHeight: 44.763,
  groundSamplePoints: [[0.871,4.406],[1.524,4.216],[0.219,4.596],[1.164,5.414]],
  groundNapM: 1.773,
  parts: [
  {
    vertices: [
      [3.081,2.655,-0.55],
      [3.167,2.581,-0.55],
      [0.751,-2.925,-0.55],
      [-2.743,-3.144,-0.55],
      [-0.81,3.475,-0.55],
      [-0.447,3.4,-0.55],
      [-0.492,3.16,-0.55],
      [1.801,2.716,-0.55],
      [1.682,2.095,-0.55],
      [2.6,1.916,-0.55],
      [2.754,2.726,-0.55],
      [3.167,2.581,13.702],
      [3.081,2.655,13.705],
      [2.754,2.726,13.713],
      [2.6,1.916,13.711],
      [0.751,-2.925,13.722],
      [1.682,2.095,13.734],
      [1.801,2.716,13.735],
      [-0.492,3.16,13.791],
      [-0.447,3.4,13.791],
      [-2.743,-3.144,13.802],
      [-0.81,3.475,13.8],
    ],
    faces: [
      [9,1,2],
      [6,3,4],
      [4,5,6],
      [6,7,8],
      [9,10,0],
      [3,6,2],
      [1,9,0],
      [2,6,8],
      [8,9,2],
      [0,12,11],
      [11,1,0],
      [10,13,12],
      [12,0,10],
      [14,10,9],
      [10,14,13],
      [1,11,2],
      [15,2,11],
      [8,16,14],
      [14,9,8],
      [7,17,16],
      [16,8,7],
      [6,18,17],
      [17,7,6],
      [19,18,5],
      [6,5,18],
      [15,3,2],
      [3,15,20],
      [4,21,19],
      [19,5,4],
      [21,4,3],
      [3,20,21],
      [18,19,21],
      [16,17,18],
      [12,13,14],
      [15,11,14],
      [21,20,18],
      [12,14,11],
      [15,18,20],
      [15,14,16],
      [16,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.8,2.73],[-0.811,3.489]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.75,0.72],[4.83,6.98,0.58],[7.88,10.03,0.58],[10.93,13.07,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "torensteeg-5-amsterdam",
  name: "Torensteeg 5 (Amsterdam)",
  description: "Torensteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00353/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005142?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
