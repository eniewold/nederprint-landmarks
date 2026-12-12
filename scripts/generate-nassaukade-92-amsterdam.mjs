// Nassaukade 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159346",
  origin: [120171.17,487680.03],
  groundHeight: 43.567,
  groundSamplePoints: [[7.58,-2.982],[8.23,-1.33],[6.929,-4.633],[8.557,-3.366]],
  groundNapM: 0.577,
  parts: [
  {
    vertices: [
      [-4.993,5.776,-0.55],
      [7.628,0.806,-0.55],
      [5.028,-5.801,-0.55],
      [-7.643,-0.812,-0.55],
      [-7.249,0.169,-0.55],
      [6.596,1.212,-0.55],
      [5.258,-5.216,-0.55],
      [6.596,1.212,17.342],
      [-4.993,5.776,17.449],
      [7.628,0.806,14.503],
      [-7.249,0.169,17.437],
      [-7.643,-0.812,14.233],
      [5.028,-5.801,13.683],
      [5.258,-5.216,14.528],
      [5.258,-5.216,15.588],
      [4.594,-4.567,16.714],
      [4.443,-4.293,17.33],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [0,8,7],
      [7,5,0],
      [5,7,9],
      [9,1,5],
      [11,4,3],
      [4,11,10],
      [13,14,12],
      [2,6,12],
      [13,12,6],
      [1,9,6],
      [13,6,9],
      [12,3,2],
      [3,12,11],
      [10,0,4],
      [0,10,8],
      [13,15,14],
      [7,8,16],
      [10,16,8],
      [7,16,9],
      [13,9,15],
      [15,9,16],
      [15,16,10],
      [15,11,12],
      [12,14,15],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.023,-5.79],[7.624,0.816]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.53,6.52,0.58],[7.42,9.41,0.58],[10.31,12.3,0.58],[13.2,15.19,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.83,
    sill: true,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-92-amsterdam",
  name: "Nassaukade 92",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01447/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
