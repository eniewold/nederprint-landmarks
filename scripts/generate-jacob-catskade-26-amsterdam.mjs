// Jacob Catskade 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163889",
  origin: [120306.86,488342.34],
  groundHeight: 43.767,
  groundSamplePoints: [[2.769,-7.205],[1.603,-7.654],[3.936,-6.756],[3.147,-8.185]],
  groundNapM: 0.777,
  parts: [
  {
    vertices: [
      [2.839,-5.731,-0.55],
      [2.61,-5.698,-0.55],
      [2.451,-5.88,-0.55],
      [-0.049,-6.842,-0.55],
      [-4.615,5.052,-0.55],
      [0.052,6.848,-0.55],
      [4.617,-5.046,-0.55],
      [1.905,-6.09,-0.55],
      [-0.474,-5.735,-0.55],
      [-4.615,5.052,14.427],
      [-0.474,-5.735,15.004],
      [-0.049,-6.842,12.48],
      [4.617,-5.046,15.097],
      [0.052,6.848,14.461],
      [1.905,-6.09,12.5],
      [1.135,-5.494,14.268],
      [1.135,-5.494,15.032],
      [0.416,-5.394,15.011],
      [1.905,-6.09,15.077],
      [2.451,-5.88,15.081],
      [2.61,-5.698,15.077],
      [2.839,-5.731,15.084],
    ],
    faces: [
      [6,0,1],
      [1,2,7],
      [7,3,8],
      [8,4,5],
      [5,6,1],
      [1,7,8],
      [8,5,1],
      [9,4,8],
      [8,10,9],
      [11,8,3],
      [8,11,10],
      [5,13,6],
      [12,6,13],
      [4,9,5],
      [13,5,9],
      [11,3,7],
      [7,14,11],
      [15,16,17],
      [18,15,14],
      [15,18,16],
      [14,7,2],
      [14,19,18],
      [19,14,2],
      [20,1,0],
      [0,21,20],
      [1,20,2],
      [19,2,20],
      [21,0,6],
      [6,12,21],
      [10,15,17],
      [15,10,11],
      [15,11,14],
      [18,19,16],
      [9,10,17],
      [20,12,16],
      [20,21,12],
      [20,16,19],
      [9,17,13],
      [13,16,12],
      [16,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.049,-6.843],[4.618,-5.047]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.71,0.72],[4.79,6.91,0.58],[7.81,9.92,0.58],[10.82,12.94,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.58,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-26-amsterdam",
  name: "Jacob Catskade 26",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02092/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
