// Nicolaas Witsenkade 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180404",
  origin: [121494.77,485725.35],
  groundHeight: 43.598,
  groundSamplePoints: [[-0.933,-9.341],[0.817,-9.493],[-2.684,-9.188],[-1.024,-10.387]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-2.662,8.386,-0.55],
      [4.32,7.615,-0.55],
      [2.685,-8.299,-0.55],
      [-4.316,-7.689,-0.55],
      [4.069,5.171,-0.55],
      [-2.902,6.058,-0.55],
      [-2.777,7.269,-0.55],
      [4.225,6.685,-0.55],
      [-2.902,6.058,13.971],
      [-2.902,6.058,7.226],
      [-4.316,-7.689,14.279],
      [2.685,-8.299,14.313],
      [0.46,5.296,13.997],
      [0.46,5.296,7.403],
      [4.069,5.171,14.01],
      [4.069,5.171,7.336],
      [4.225,6.685,2.997],
      [4.225,6.685,6.773],
      [-2.777,7.269,6.775],
      [-2.777,7.269,3.12],
      [4.32,7.615,2.725],
      [-2.662,8.386,2.794],
    ],
    faces: [
      [4,2,3],
      [7,5,6],
      [7,0,1],
      [5,7,4],
      [5,4,3],
      [0,7,6],
      [9,5,3],
      [9,10,8],
      [10,9,3],
      [10,3,2],
      [2,11,10],
      [9,8,13],
      [12,13,8],
      [13,12,14],
      [14,15,13],
      [16,17,15],
      [4,7,16],
      [16,15,4],
      [15,14,11],
      [2,4,15],
      [15,11,2],
      [19,6,5],
      [19,9,18],
      [9,19,5],
      [1,20,7],
      [16,7,20],
      [19,18,17],
      [17,16,19],
      [21,0,6],
      [6,19,21],
      [0,21,20],
      [20,1,0],
      [8,10,12],
      [11,14,12],
      [11,12,10],
      [13,15,17],
      [18,9,13],
      [13,17,18],
      [19,16,21],
      [20,21,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.317,-7.691],[2.685,-8.301]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.92,0.72],[5.0,7.27,0.58],[8.17,10.43,0.58],[11.33,13.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.24,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-22-amsterdam",
  name: "Nicolaas Witsenkade 22",
  description: "De gevel aan de waterzijde is circa 7,03 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00835/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
