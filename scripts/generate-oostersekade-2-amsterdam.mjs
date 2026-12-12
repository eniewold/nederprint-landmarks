// Oostersekade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182659",
  origin: [122258.67,487193.35],
  groundHeight: 44.663,
  groundSamplePoints: [[4.515,3.572],[5.99,2.315],[3.041,4.83],[5.197,4.371]],
  groundNapM: 1.673,
  parts: [
  {
    vertices: [
      [0.69,5.045,-0.55],
      [6.589,0.015,-0.55],
      [-1.958,-5.394,-0.55],
      [-5.812,0.695,-0.55],
      [3.474,-1.956,-0.55],
      [-4.027,-2.125,-0.55],
      [-3.463,2.266,-0.55],
      [-2.343,3.016,-0.55],
      [6.589,0.015,14.038],
      [0.69,5.045,14.006],
      [3.474,-1.956,18.52],
      [-3.463,2.266,15.818],
      [-5.812,0.695,16.075],
      [-1.958,-5.394,10.927],
      [-4.027,-2.125,12.314],
      [-4.027,-2.125,15.859],
      [-2.343,3.016,18.475],
      [-3.463,2.266,16.873],
      [-0.624,-1.783,15.476],
      [-0.624,-1.783,15.379],
      [-0.865,-1.439,15.505],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [5,3,6],
      [4,7,0],
      [7,4,5],
      [7,5,6],
      [0,9,1],
      [8,1,9],
      [8,4,1],
      [4,8,10],
      [3,12,11],
      [11,6,3],
      [13,2,4],
      [4,10,13],
      [14,3,5],
      [14,15,12],
      [3,14,12],
      [11,17,16],
      [7,6,11],
      [11,16,7],
      [19,20,18],
      [17,11,20],
      [15,14,19],
      [19,18,15],
      [13,5,2],
      [5,13,14],
      [7,16,9],
      [9,0,7],
      [11,12,15],
      [18,20,15],
      [11,15,20],
      [14,13,19],
      [16,17,20],
      [10,19,13],
      [16,20,10],
      [19,10,20],
      [10,8,9],
      [9,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.589,0.03],[0.69,5.06]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.23,0.65],[12.24,13.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.63,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostersekade-2-amsterdam",
  name: "Oostersekade 2",
  description: "De gevel aan de waterzijde is circa 7,75 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03865/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
