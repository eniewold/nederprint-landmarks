// Westlandgracht 245 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068753",
  origin: [118142.85,484559.5],
  groundHeight: 43.634,
  groundSamplePoints: [[-7.046,-0.021],[-7.041,-1.608],[-7.05,1.567],[-8.096,-0.024]],
  groundNapM: 0.644,
  parts: [
  {
    vertices: [
      [5.713,-3.172,-0.55],
      [-5.686,-3.206,-0.55],
      [-5.706,3.144,-0.55],
      [5.695,3.178,-0.55],
      [2.858,3.169,-0.55],
      [2.967,-3.181,-0.55],
      [0.034,-3.189,-0.55],
      [-1.888,-3.195,-0.55],
      [-1.887,3.155,-0.55],
      [0.068,3.161,-0.55],
      [5.695,3.178,12.599],
      [2.858,3.169,12.648],
      [-5.706,3.144,14.556],
      [-5.686,-3.206,14.533],
      [5.713,-3.172,12.608],
      [2.858,3.169,15.253],
      [0.068,3.161,15.376],
      [2.967,-3.181,12.655],
      [-1.887,3.155,17.688],
      [-1.888,-3.195,17.65],
      [0.034,-3.189,15.376],
      [2.967,-3.181,15.246],
    ],
    faces: [
      [5,3,0],
      [4,5,6],
      [2,7,1],
      [7,2,8],
      [6,9,4],
      [3,5,4],
      [7,8,6],
      [9,6,8],
      [4,11,10],
      [10,3,4],
      [13,2,1],
      [2,13,12],
      [3,10,0],
      [14,0,10],
      [9,16,11],
      [11,4,9],
      [15,11,16],
      [14,5,0],
      [5,14,17],
      [2,12,8],
      [18,8,12],
      [20,7,6],
      [7,20,19],
      [13,1,7],
      [7,19,13],
      [17,6,5],
      [17,21,20],
      [6,17,20],
      [11,15,21],
      [21,17,11],
      [8,18,16],
      [16,9,8],
      [18,12,19],
      [13,19,12],
      [14,10,17],
      [11,17,10],
      [21,15,20],
      [16,20,15],
      [19,20,16],
      [16,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.705,3.158],[-5.686,-3.192]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.82,0.65],[6.83,8.65,0.65],[9.66,11.47,0.65],[12.48,14.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.93,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-245-amsterdam",
  name: "Westlandgracht 245",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_08-04-28_00126/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
