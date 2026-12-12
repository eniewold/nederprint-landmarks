// Admiralengracht 183 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122261",
  origin: [118855.28,486996.59],
  groundHeight: 43.361,
  groundSamplePoints: [[5.871,1.059],[6.185,-0.688],[5.557,2.806],[6.905,1.245]],
  groundNapM: 0.371,
  parts: [
  {
    vertices: [
      [5.171,-2.681,-0.55],
      [-3.922,-4.313,-0.55],
      [-5.177,2.677,-0.55],
      [3.914,4.307,-0.55],
      [-0.143,3.579,-0.55],
      [-1.921,-3.953,-0.55],
      [3.914,4.307,15.096],
      [-0.143,3.579,12.413],
      [-0.143,3.579,15.034],
      [-0.677,0.057,12.434],
      [-0.677,0.057,15.027],
      [-5.177,2.677,12.393],
      [-3.922,-4.313,12.447],
      [5.171,-2.681,15.118],
      [-1.921,-3.953,15.009],
      [-1.921,-3.953,12.455],
      [-2.395,-0.263,15.001],
      [-2.395,-0.263,12.427],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [11,2,1],
      [1,12,11],
      [3,6,0],
      [13,0,6],
      [15,5,0],
      [15,13,14],
      [13,15,0],
      [12,1,5],
      [5,15,12],
      [16,17,15],
      [15,14,16],
      [17,16,9],
      [10,9,16],
      [2,11,4],
      [7,4,11],
      [6,8,10],
      [14,13,10],
      [10,16,14],
      [6,10,13],
      [17,9,7],
      [12,15,17],
      [17,7,11],
      [11,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.171,-2.674],[3.914,4.314]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.87,0.65],[6.88,8.72,0.65],[9.73,11.57,0.65],[12.58,14.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.06,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-183-amsterdam",
  name: "Admiralengracht 183",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
