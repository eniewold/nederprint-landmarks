// Jacob van Lennepkade 193 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164403",
  origin: [119315.39,486214.97],
  groundHeight: 43.681,
  groundSamplePoints: [[-2.559,6.662],[-3.726,6.216],[-1.392,7.107],[-2.933,7.643]],
  groundNapM: 0.691,
  parts: [
  {
    vertices: [
      [4.415,-4.513,-0.55],
      [-0.247,-6.311,-0.55],
      [-4.41,4.498,-0.55],
      [0.257,6.281,-0.55],
      [2.143,-5.389,-0.55],
      [-3.2,1.355,-0.55],
      [-3.58,4.815,-0.55],
      [-2.049,5.4,-0.55],
      [-2.049,5.4,17.032],
      [-3.58,4.815,15.874],
      [-4.41,4.498,13.376],
      [-0.247,-6.311,15.203],
      [2.143,-5.389,17.013],
      [-2.898,1.725,14.415],
      [-2.898,1.725,15.528],
      [-3.13,3.704,15.885],
      [-3.2,1.355,13.241],
      [-3.2,1.355,15.234],
      [0.257,6.281,15.338],
      [4.415,-4.513,15.343],
    ],
    faces: [
      [5,0,4],
      [4,1,5],
      [5,2,6],
      [5,7,3],
      [0,5,3],
      [7,5,6],
      [6,9,7],
      [8,7,9],
      [2,10,6],
      [9,6,10],
      [11,1,4],
      [4,12,11],
      [13,14,15],
      [16,2,5],
      [2,16,10],
      [16,5,1],
      [16,11,17],
      [11,16,1],
      [17,13,16],
      [13,17,14],
      [7,8,18],
      [18,3,7],
      [19,4,0],
      [4,19,12],
      [3,18,0],
      [19,0,18],
      [10,13,15],
      [15,9,10],
      [13,10,16],
      [17,11,12],
      [8,9,15],
      [14,17,12],
      [8,15,14],
      [14,12,8],
      [8,12,18],
      [19,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.257,6.292],[-4.411,4.509]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.01,0.72],[4.88,7.56,0.65],[8.34,11.03,0.65],[12.04,14.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.64,
    sill: false,
    ledge: 4.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-193-amsterdam",
  name: "Jacob van Lennepkade 193",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
