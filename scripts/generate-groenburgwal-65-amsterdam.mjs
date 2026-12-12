// Groenburgwal 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178370",
  origin: [121669.16,486790.68],
  groundHeight: 43.67,
  groundSamplePoints: [[-8.545,5.698],[-9.436,4.089],[-7.655,7.306],[-9.464,6.206]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [-9.144,1.815,-0.55],
      [-5.634,8.181,-0.55],
      [-5.582,8.249,-0.55],
      [9.534,-2.267,-0.55],
      [5.769,-7.483,-0.55],
      [4.829,-7.281,-0.55],
      [4.738,-7.723,-0.55],
      [2.687,-6.314,-0.55],
      [7.055,-0.542,-0.55],
      [2.687,-6.314,20.529],
      [2.687,-6.314,4.295],
      [7.055,-0.542,4.563],
      [7.055,-0.542,20.545],
      [-9.144,1.815,20.278],
      [4.829,-7.281,4.378],
      [5.769,-7.483,4.417],
      [-5.634,8.181,20.276],
      [-5.582,8.249,20.276],
      [4.738,-7.723,4.368],
      [9.534,-2.267,4.651],
    ],
    faces: [
      [5,6,7],
      [8,0,1],
      [1,2,8],
      [8,3,4],
      [8,5,7],
      [0,8,7],
      [5,8,4],
      [11,12,9],
      [9,10,11],
      [10,0,7],
      [10,9,13],
      [0,10,13],
      [14,5,4],
      [4,15,14],
      [16,1,0],
      [0,13,16],
      [17,2,1],
      [1,16,17],
      [5,14,18],
      [18,6,5],
      [10,7,6],
      [6,18,10],
      [8,11,3],
      [19,3,11],
      [3,19,15],
      [15,4,3],
      [2,17,11],
      [11,8,2],
      [12,11,17],
      [10,18,14],
      [19,11,15],
      [14,15,11],
      [10,14,11],
      [13,9,12],
      [17,16,12],
      [13,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.583,8.261],[-9.145,1.827]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.71,0.65],[6.72,8.49,0.65],[9.5,11.27,0.65],[12.28,14.05,0.65],[15.06,16.83,0.65],[17.84,19.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 20.25,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenburgwal-65-amsterdam",
  name: "Groenburgwal 65",
  description: "De gevel aan de waterzijde is circa 7,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 7 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03757/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
