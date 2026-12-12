// Veemarkt 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099903",
  origin: [124254.83,486722.88],
  groundHeight: 43.77,
  groundSamplePoints: [[0.039,-7.35],[1.911,-7.34],[-1.833,-7.359],[0.045,-8.399]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [3.776,-5.97,-0.55],
      [-3.713,-6.009,-0.55],
      [-3.774,5.996,-0.55],
      [3.715,6.032,-0.55],
      [0.314,6.015,-0.55],
      [3.741,0.742,-0.55],
      [3.715,6.032,7.021],
      [0.314,6.015,4.831],
      [0.314,6.015,6.113],
      [0.771,3.376,4.861],
      [0.771,3.376,6.229],
      [-3.774,5.996,4.813],
      [-3.713,-6.009,4.936],
      [3.776,-5.97,4.971],
      [3.741,0.742,7.018],
      [3.741,0.742,4.902],
      [0.633,0.863,6.187],
      [0.633,0.863,4.886],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [11,2,1],
      [1,12,11],
      [12,1,0],
      [0,13,12],
      [3,6,15],
      [15,5,3],
      [14,15,6],
      [16,17,15],
      [15,14,16],
      [5,15,0],
      [13,0,15],
      [2,11,4],
      [7,4,11],
      [16,9,17],
      [9,16,10],
      [13,15,17],
      [11,12,17],
      [9,7,11],
      [13,17,12],
      [17,9,11],
      [6,8,10],
      [16,14,10],
      [6,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.712,-6.019],[3.776,-5.98]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.17,0.72],[3.16,4.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 4.9,
    sill: false,
    ledge: 2.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-58-amsterdam",
  name: "Veemarkt 58",
  description: "De gevel aan de waterzijde is circa 7,49 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000211/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
