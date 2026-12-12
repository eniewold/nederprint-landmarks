// Nassaukade 135 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158911",
  origin: [120056.27,487340.86],
  groundHeight: 43.972,
  groundSamplePoints: [[-8.014,3.291],[-8.689,1.775],[-7.34,4.807],[-8.974,3.718]],
  groundNapM: 0.982,
  parts: [
  {
    vertices: [
      [5.077,-5.442,-0.55],
      [-8.129,-0.292,-0.55],
      [-5.431,5.77,-0.55],
      [-3.827,5.057,-0.55],
      [8.76,-0.352,-0.55],
      [-7.892,0.241,-0.55],
      [-4.324,5.279,-0.55],
      [8.76,-0.352,16.965],
      [-3.827,5.057,17.341],
      [-4.324,5.279,14.157],
      [-4.324,5.279,17.356],
      [-7.892,0.241,17.325],
      [-7.892,0.241,13.797],
      [-8.129,-0.292,17.319],
      [-5.431,5.77,13.794],
      [5.077,-5.442,16.935],
      [-6.762,-0.236,17.291],
      [-6.762,-0.236,14.165],
    ],
    faces: [
      [0,1,5],
      [5,2,6],
      [3,4,0],
      [3,5,6],
      [5,3,0],
      [3,8,7],
      [7,4,3],
      [9,10,8],
      [3,6,9],
      [9,8,3],
      [12,5,1],
      [12,13,11],
      [13,12,1],
      [14,2,5],
      [5,12,14],
      [4,7,15],
      [15,0,4],
      [2,14,6],
      [9,6,14],
      [15,1,0],
      [1,15,13],
      [12,11,17],
      [16,17,11],
      [16,9,17],
      [9,16,10],
      [14,12,17],
      [17,9,14],
      [15,7,8],
      [11,13,16],
      [8,10,16],
      [15,16,13],
      [15,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.432,5.774],[-8.13,-0.29]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.3,0.72],[4.49,6.74,0.65],[7.75,10.01,0.65],[11.02,13.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.91,
    sill: false,
    ledge: 3.82,
  },
  {
    line: [[5.076,-5.438],[8.76,-0.35]],
    margin: 0.5,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.22,0.65],[4.41,6.62,0.65],[7.63,9.84,0.65],[10.85,13.06,0.65],[14.07,16.28,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-135-amsterdam",
  name: "Nassaukade 135",
  description: "De gevel aan de waterzijde is circa 6,64 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00011/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
