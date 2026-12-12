// Cornelis Anthoniszstraat 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158592",
  origin: [120870.69,485252.55],
  groundHeight: 43.88,
  groundSamplePoints: [[4.852,0.777],[4.834,4.641],[4.87,-3.087],[5.902,0.782]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [3.537,-6.972,-0.55],
      [3.283,-7.05,-0.55],
      [3.121,-7.023,-0.55],
      [3.124,-7.099,-0.55],
      [-1.733,-8.603,-0.55],
      [-5.261,2.631,-0.55],
      [-2.386,3.557,-0.55],
      [-3.317,6.453,-0.55],
      [3.466,8.484,-0.55],
      [3.519,-6.065,-0.55],
      [3.519,-6.065,15.8],
      [3.466,8.484,15.361],
      [3.537,-6.972,15.827],
      [-3.317,6.453,15.75],
      [-2.386,3.557,15.792],
      [-5.261,2.631,15.959],
      [-1.733,-8.603,16.13],
      [3.124,-7.099,15.85],
      [3.121,-7.023,15.848],
      [3.283,-7.05,15.841],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,8],
      [9,0,2],
      [9,4,6],
      [6,8,9],
      [4,9,2],
      [8,11,9],
      [10,9,11],
      [9,10,0],
      [12,0,10],
      [7,13,11],
      [11,8,7],
      [13,7,6],
      [6,14,13],
      [5,15,14],
      [14,6,5],
      [15,5,4],
      [4,16,15],
      [17,4,3],
      [4,17,16],
      [2,18,3],
      [17,3,18],
      [19,2,1],
      [2,19,18],
      [12,1,0],
      [1,12,19],
      [16,17,18],
      [14,15,16],
      [11,13,14],
      [19,12,18],
      [14,16,10],
      [10,11,14],
      [10,18,12],
      [18,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.537,-6.957],[3.467,8.499]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.92,0.72],[4.11,6.02,0.65],[7.03,8.95,0.65],[9.96,11.87,0.65],[12.88,14.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.43,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "cornelis-anthoniszstraat-81-amsterdam",
  name: "Cornelis Anthoniszstraat 81",
  description: "De gevel aan de waterzijde is circa 15,46 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-27-21_00251/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
