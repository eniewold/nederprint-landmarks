// John Fernhouthof 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246401",
  origin: [128454.18,485654.07],
  groundHeight: 43.856,
  groundSamplePoints: [[-4.258,-4.849],[-5.328,-3.909],[-3.188,-5.79],[-4.951,-5.638]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [-1.226,-5.72,-0.55],
      [-5.507,-1.958,-0.55],
      [1.22,5.703,-0.55],
      [5.502,1.943,-0.55],
      [-3.116,0.766,-0.55],
      [1.049,-3.13,-0.55],
      [-5.269,-1.686,-0.55],
      [-4.276,-2.667,8.458],
      [-4.276,-2.667,6.772],
      [-2.001,-0.277,6.722],
      [-2.001,-0.277,8.331],
      [-5.269,-1.686,8.619],
      [-5.269,-1.686,6.769],
      [1.22,5.703,9.638],
      [-3.116,0.766,8.508],
      [-3.116,0.766,9.688],
      [5.502,1.943,9.646],
      [-5.507,-1.958,6.775],
      [-1.226,-5.72,6.782],
      [1.049,-3.13,6.729],
      [-2.001,-0.277,9.69],
      [1.049,-3.13,9.697],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [0,1,6],
      [5,4,3],
      [4,5,6],
      [9,10,8],
      [7,8,10],
      [7,12,8],
      [12,7,11],
      [14,2,4],
      [14,15,13],
      [2,14,13],
      [2,13,3],
      [16,3,13],
      [12,6,1],
      [1,17,12],
      [17,1,0],
      [0,18,17],
      [5,19,0],
      [18,0,19],
      [20,14,10],
      [14,20,15],
      [12,4,6],
      [12,11,14],
      [4,12,14],
      [10,9,19],
      [10,21,20],
      [21,10,19],
      [3,16,19],
      [19,5,3],
      [21,19,16],
      [7,10,11],
      [14,11,10],
      [12,17,8],
      [19,9,8],
      [18,8,17],
      [18,19,8],
      [15,20,13],
      [16,13,20],
      [21,16,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.508,-1.954],[-1.226,-5.716]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.09,0.72],[4.28,6.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.74,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-32-amsterdam",
  name: "John Fernhouthof 32",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000568/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
