// Kalkmarkt 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182751",
  origin: [122261.47,487300.14],
  groundHeight: 44.723,
  groundSamplePoints: [[3.614,-4.589],[2.742,-5.232],[4.485,-3.945],[4.237,-5.434]],
  groundNapM: 1.733,
  parts: [
  {
    vertices: [
      [4.554,-2.231,-0.55],
      [1.069,-4.805,-0.55],
      [-4.542,2.182,-0.55],
      [-1.076,4.78,-0.55],
      [-2.341,3.831,-0.55],
      [2.873,-3.472,-0.55],
      [-1.076,4.78,12.326],
      [-2.341,3.831,15.019],
      [1.069,-4.805,10.866],
      [2.873,-3.472,14.948],
      [4.554,-2.231,11.386],
      [-4.542,2.182,10.014],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.069,-4.79],[4.554,-2.216]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.9,0.65],[6.91,8.75,0.65],[9.76,11.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.23,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalkmarkt-11-amsterdam",
  name: "Kalkmarkt 11",
  description: "De gevel aan de waterzijde is circa 4,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03954/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
