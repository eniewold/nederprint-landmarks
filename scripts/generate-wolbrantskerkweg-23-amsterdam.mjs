// Wolbrantskerkweg 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124755",
  origin: [114815.86,485910.64],
  groundHeight: 42.567,
  groundSamplePoints: [[-4.476,-4.584]],
  groundNapM: -0.423,
  parts: [
  {
    vertices: [
      [3.957,0.263,-0.55],
      [5.6,-4.758,-0.55],
      [-1.195,-6.939,-0.55],
      [-5.178,5.443,-0.55],
      [0.586,7.291,-0.55],
      [2.944,-0.048,-0.55],
      [3.537,0.131,-0.55],
      [-2.926,-1.557,-0.55],
      [0.586,7.291,6.035],
      [-5.178,5.443,6.109],
      [5.6,-4.758,9.872],
      [3.957,0.263,9.895],
      [3.537,0.131,9.903],
      [-2.006,-1.616,10.01],
      [-2.006,-1.616,6.129],
      [-2.926,-1.557,6.138],
      [-2.926,-1.557,10.027],
      [-1.195,-6.939,10.004],
      [2.944,-0.048,6.065],
      [2.944,-0.048,9.914],
    ],
    faces: [
      [6,0,1],
      [5,2,7],
      [7,3,4],
      [5,6,1],
      [7,4,5],
      [2,5,1],
      [3,9,8],
      [8,4,3],
      [0,11,10],
      [10,1,0],
      [6,12,11],
      [11,0,6],
      [15,16,13],
      [13,14,15],
      [9,3,7],
      [7,15,9],
      [10,2,1],
      [2,10,17],
      [15,7,2],
      [15,17,16],
      [17,15,2],
      [4,8,5],
      [18,5,8],
      [14,13,19],
      [19,18,14],
      [18,19,12],
      [6,5,18],
      [18,12,6],
      [9,15,14],
      [18,8,14],
      [9,14,8],
      [10,11,12],
      [16,17,13],
      [12,19,10],
      [13,17,19],
      [10,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.552,-5.058],[0.598,7.247]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.73,0.72],[3.92,5.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.01,
    sill: false,
    ledge: 3.25,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "wolbrantskerkweg-23-amsterdam",
  name: "Wolbrantskerkweg 23",
  description: "De gevel aan de waterzijde is circa 12,92 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241021_0921_Track94_Sphere_00030/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
