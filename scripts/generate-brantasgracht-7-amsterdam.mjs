// Brantasgracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112112",
  origin: [123561.11,488030.88],
  groundHeight: 43.849,
  groundSamplePoints: [[-6.077,1.782],[-5.728,2.973],[-6.426,0.592],[-7.085,2.078]],
  groundNapM: 0.859,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.586,-0.253,-0.55],
      [-3.616,3.654,-0.55],
      [5.484,0.988,-0.55],
      [4.086,-3.773,-0.55],
      [-5.476,-0.971,-0.55],
      [-5.219,-0.094,-0.55],
      [-5.476,-0.971,14.918],
      [4.086,-3.773,14.941],
      [-3.616,3.654,14.884],
      [-4.586,-0.253,14.913],
      [5.484,0.988,14.907],
      [-5.219,-0.094,14.911],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.616,3.654],[-4.586,-0.253]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.81,0.72],[4.0,5.79,0.65],[6.8,8.6,0.65],[9.61,11.41,0.65],[12.42,14.21,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-7-amsterdam",
  name: "Brantasgracht 7",
  description: "De gevel aan de waterzijde is circa 4,03 m breed. Het model heeft 1 vensteras en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02573/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
