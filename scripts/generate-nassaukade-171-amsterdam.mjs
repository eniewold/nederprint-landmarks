// Nassaukade 171 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153093",
  origin: [120076.07,487064.8],
  groundHeight: 43.511,
  groundSamplePoints: [[10.572,2.751],[10.157,4.361],[10.988,1.141],[11.589,3.014]],
  groundNapM: 0.521,
  parts: [
  {
    vertices: [
      [10.097,-0.807,-0.55],
      [-8.445,-5.651,-0.55],
      [-10.079,0.795,-0.55],
      [7.721,5.458,-0.55],
      [8.434,5.633,-0.55],
      [-7.322,1.517,-0.55],
      [-8.943,-3.686,-0.55],
      [-5.173,0.579,15.138],
      [7.721,5.458,14.954],
      [-7.322,1.517,0.962],
      [-7.322,1.517,15.174],
      [-8.445,-5.651,15.17],
      [10.097,-0.807,14.898],
      [8.434,5.633,14.943],
      [-10.079,0.795,0.955],
      [-8.943,-3.686,0.969],
      [-5.173,0.579,0.972],
      [-8.943,-3.686,15.184],
      [-5.763,-2.226,0.977],
      [-5.763,-2.226,15.139],
      [-6.939,-1.952,0.972],
      [-6.939,-1.952,15.158],
    ],
    faces: [
      [0,3,4],
      [5,0,1],
      [6,2,5],
      [0,5,3],
      [1,6,5],
      [9,10,8],
      [3,5,9],
      [9,8,3],
      [12,1,0],
      [1,12,11],
      [3,8,13],
      [13,4,3],
      [4,13,12],
      [12,0,4],
      [2,14,5],
      [9,5,14],
      [14,2,6],
      [6,15,14],
      [7,9,16],
      [9,7,10],
      [15,6,1],
      [15,11,17],
      [11,15,1],
      [7,16,18],
      [18,19,7],
      [20,21,19],
      [19,18,20],
      [15,17,21],
      [21,20,15],
      [8,10,7],
      [12,13,8],
      [17,11,19],
      [19,21,17],
      [8,7,12],
      [12,19,11],
      [19,12,7],
      [9,14,20],
      [18,16,20],
      [15,20,14],
      [9,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.096,-0.806],[8.434,5.634]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.8,0.65],[6.81,8.61,0.65],[9.62,11.42,0.65],[12.43,14.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.87,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-171-amsterdam",
  name: "Nassaukade 171",
  description: "De gevel aan de waterzijde is circa 6,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00643/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
