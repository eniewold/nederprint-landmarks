// Westlandgracht 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012150556",
  origin: [118140.71,485185.77],
  groundHeight: 43.612,
  groundSamplePoints: [[-6.847,-0.014],[-6.843,-1.54],[-6.851,1.51],[-7.897,-0.017]],
  groundNapM: 0.622,
  parts: [
  {
    vertices: [
      [5.505,-3.042,-0.55],
      [-5.485,-3.07,-0.55],
      [-5.5,3.03,-0.55],
      [5.489,3.058,-0.55],
      [1.528,-3.052,-0.55],
      [-0.523,-3.057,-0.55],
      [-2.102,-3.061,-0.55],
      [-2.224,3.039,-0.55],
      [-0.598,3.043,-0.55],
      [1.468,3.048,-0.55],
      [5.505,-3.042,12.422],
      [5.489,3.058,12.443],
      [-5.485,-3.07,12.761],
      [-2.102,-3.061,17.212],
      [-5.5,3.03,12.882],
      [1.468,3.048,12.53],
      [-2.224,3.039,17.194],
      [-0.523,-3.057,15.269],
      [1.468,3.048,15.092],
      [-0.598,3.043,15.194],
      [1.528,-3.052,15.168],
      [1.528,-3.052,12.508],
    ],
    faces: [
      [3,0,4],
      [7,1,2],
      [6,7,8],
      [9,3,4],
      [1,7,6],
      [5,8,9],
      [9,4,5],
      [8,5,6],
      [3,11,10],
      [10,0,3],
      [12,1,6],
      [6,13,12],
      [12,2,1],
      [2,12,14],
      [9,15,11],
      [11,3,9],
      [2,14,7],
      [16,7,14],
      [17,6,5],
      [6,17,13],
      [8,19,15],
      [15,9,8],
      [18,15,19],
      [7,16,19],
      [19,8,7],
      [15,18,21],
      [20,21,18],
      [21,5,4],
      [21,20,17],
      [5,21,17],
      [10,4,0],
      [4,10,21],
      [13,14,12],
      [14,13,16],
      [13,17,16],
      [19,16,17],
      [18,19,17],
      [17,20,18],
      [11,15,21],
      [21,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.505,3.039],[-5.489,-3.061]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.5,0.65],[7.51,9.65,0.65],[10.66,12.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.44,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-71-amsterdam",
  name: "Westlandgracht 71",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00270/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
