// Jacob van Lennepkade 259–263 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101853",
  origin: [119093.02,486127.7],
  groundHeight: 44.306,
  groundSamplePoints: [[-2.958,7.812],[-4.185,7.353],[-1.73,8.271],[-3.326,8.796]],
  groundNapM: 1.316,
  parts: [
  {
    vertices: [
      [-4.569,5.66,-0.55],
      [-2.19,6.589,-0.55],
      [-0.03,7.459,-0.55],
      [5.069,-5.798,-0.55],
      [0.09,-7.761,-0.55],
      [-4.94,5.622,-0.55],
      [-4.62,5.74,-0.55],
      [-0.938,-5.024,-0.55],
      [4.341,-3.905,-0.55],
      [-0.938,-5.024,14.136],
      [0.09,-7.761,13.853],
      [-0.938,-5.024,16.524],
      [4.341,-3.905,14.019],
      [4.341,-3.905,16.489],
      [-0.03,7.459,16.663],
      [-2.19,6.589,16.672],
      [-4.62,5.74,16.684],
      [-4.94,5.622,16.685],
      [5.069,-5.798,13.822],
      [-4.569,5.66,16.683],
    ],
    faces: [
      [0,5,6],
      [1,2,8],
      [8,3,4],
      [5,0,7],
      [7,1,8],
      [1,7,0],
      [7,8,4],
      [10,7,4],
      [7,10,9],
      [13,9,12],
      [9,13,11],
      [1,15,14],
      [14,2,1],
      [5,17,16],
      [16,6,5],
      [18,4,3],
      [4,18,10],
      [8,12,18],
      [18,3,8],
      [9,5,7],
      [9,11,17],
      [5,9,17],
      [2,14,12],
      [12,8,2],
      [13,12,14],
      [6,16,19],
      [19,0,6],
      [0,19,15],
      [15,1,0],
      [9,10,12],
      [18,12,10],
      [13,14,15],
      [17,11,19],
      [19,16,17],
      [13,15,11],
      [19,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.03,7.466],[-4.94,5.63]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.25,0.72],[5.25,8.19,0.65],[8.83,11.76,0.65],[12.77,15.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.62,
    sill: false,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-259263-amsterdam",
  name: "Jacob van Lennepkade 259–263",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00470/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
