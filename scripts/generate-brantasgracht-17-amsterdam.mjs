// Brantasgracht 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104305",
  origin: [123554.76,488009.22],
  groundHeight: 43.695,
  groundSamplePoints: [[-6.072,1.777],[-5.754,2.862],[-6.389,0.693],[-7.079,2.072]],
  groundNapM: 0.705,
  parts: [
  {
    vertices: [
      [4.149,-3.566,-0.55],
      [-5.408,-0.765,-0.55],
      [-4.137,3.573,-0.55],
      [5.42,0.772,-0.55],
      [4.072,1.167,-0.55],
      [2.068,-2.956,-0.55],
      [2.068,-2.956,15.179],
      [2.068,-2.956,12.335],
      [4.072,1.167,12.253],
      [4.072,1.167,15.097],
      [4.149,-3.566,12.32],
      [-4.137,3.573,15.029],
      [-5.408,-0.765,15.117],
      [5.42,0.772,12.244],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [8,9,7],
      [6,7,9],
      [10,5,0],
      [5,10,7],
      [11,2,1],
      [1,12,11],
      [7,1,5],
      [7,6,12],
      [1,7,12],
      [3,13,0],
      [10,0,13],
      [4,8,13],
      [13,3,4],
      [2,11,8],
      [8,4,2],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.141,3.567],[-5.411,-0.771]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.7,0.65],[9.71,11.53,0.65],[12.54,14.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.01,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-17-amsterdam",
  name: "Brantasgracht 17",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02568/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
