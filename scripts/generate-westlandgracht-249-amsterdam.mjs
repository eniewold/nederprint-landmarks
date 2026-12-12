// Westlandgracht 249 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147216",
  origin: [118142.89,484546.78],
  groundHeight: 43.632,
  groundSamplePoints: [[-7.046,-0.021],[-7.051,1.561],[-7.042,-1.604],[-8.096,-0.024]],
  groundNapM: 0.642,
  parts: [
  {
    vertices: [
      [5.712,-3.162,-0.55],
      [-5.687,-3.196,-0.55],
      [-5.707,3.134,-0.55],
      [5.694,3.167,-0.55],
      [2.519,-3.172,-0.55],
      [2.71,3.159,-0.55],
      [-1.922,3.145,-0.55],
      [0.004,3.151,-0.55],
      [0.002,-3.18,-0.55],
      [-1.902,-3.185,-0.55],
      [5.712,-3.162,12.62],
      [5.694,3.167,12.619],
      [2.519,-3.172,12.657],
      [2.519,-3.172,15.253],
      [2.71,3.159,12.653],
      [2.71,3.159,15.233],
      [0.002,-3.18,15.402],
      [-1.902,-3.185,17.663],
      [0.004,3.151,15.393],
      [-1.922,3.145,17.681],
      [-5.707,3.134,14.603],
      [-5.687,-3.196,14.586],
    ],
    faces: [
      [4,5,0],
      [5,3,0],
      [6,8,9],
      [6,1,2],
      [5,4,7],
      [8,7,4],
      [1,6,9],
      [8,6,7],
      [3,11,0],
      [10,0,11],
      [10,4,0],
      [4,10,12],
      [14,15,12],
      [13,12,15],
      [12,8,4],
      [12,13,16],
      [8,12,16],
      [16,9,8],
      [9,16,17],
      [5,14,11],
      [11,3,5],
      [7,18,14],
      [14,5,7],
      [15,14,18],
      [2,20,6],
      [19,6,20],
      [21,2,1],
      [2,21,20],
      [6,19,18],
      [18,7,6],
      [21,1,9],
      [9,17,21],
      [12,10,14],
      [11,14,10],
      [19,17,16],
      [16,18,19],
      [13,15,18],
      [18,16,13],
      [19,20,21],
      [21,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.706,3.148],[-5.687,-3.182]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.84,0.65],[6.85,8.68,0.65],[9.69,11.51,0.65],[12.52,14.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.98,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-249-amsterdam",
  name: "Westlandgracht 249",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_08-04-28_00129/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
