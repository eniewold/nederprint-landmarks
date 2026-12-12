// Jacob van Lennepkade 416 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165902",
  origin: [119012.91,486163.68],
  groundHeight: 43.729,
  groundSamplePoints: [[2.577,-7.096],[3.753,-6.643],[1.401,-7.551],[2.955,-8.076]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [4.445,-4.938,-0.55],
      [-0.261,-6.753,-0.55],
      [-4.08,3.138,-0.55],
      [-1.895,3.982,-0.55],
      [-2.972,6.769,-0.55],
      [-0.451,7.742,-0.55],
      [-0.83,-5.28,-0.55],
      [-3.87,2.594,-0.55],
      [0.845,4.386,-0.55],
      [3.879,-3.471,-0.55],
      [3.879,-3.471,15.252],
      [0.845,4.386,12.577],
      [0.845,4.386,15.323],
      [4.445,-4.938,12.768],
      [-2.972,6.769,12.435],
      [-1.895,3.982,12.548],
      [-0.451,7.742,12.44],
      [-4.08,3.138,12.544],
      [-3.87,2.594,12.566],
      [-0.83,-5.28,15.244],
      [-0.261,-6.753,12.746],
      [-3.87,2.594,15.315],
    ],
    faces: [
      [3,7,2],
      [3,4,5],
      [3,8,9],
      [9,0,1],
      [3,6,7],
      [8,3,5],
      [6,9,1],
      [6,3,9],
      [11,12,10],
      [9,8,11],
      [11,10,9],
      [9,10,13],
      [13,0,9],
      [14,4,3],
      [3,15,14],
      [4,14,5],
      [16,5,14],
      [5,16,8],
      [11,8,16],
      [2,17,3],
      [15,3,17],
      [17,2,7],
      [7,18,17],
      [20,6,1],
      [6,20,19],
      [20,1,0],
      [0,13,20],
      [18,7,6],
      [18,19,21],
      [19,18,6],
      [18,21,11],
      [12,11,21],
      [10,19,20],
      [20,13,10],
      [15,17,18],
      [16,14,15],
      [15,18,11],
      [11,16,15],
      [19,10,12],
      [12,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.262,-6.745],[4.444,-4.929]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.74,0.65],[10.75,12.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.56,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-416-amsterdam",
  name: "Jacob van Lennepkade 416",
  description: "De gevel aan de waterzijde is circa 5,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01554/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
