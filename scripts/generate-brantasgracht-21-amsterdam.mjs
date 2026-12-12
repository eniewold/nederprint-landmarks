// Brantasgracht 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154089",
  origin: [123552.25,488000.6],
  groundHeight: 43.661,
  groundSamplePoints: [[-6.084,1.765],[-5.768,2.855],[-6.4,0.676],[-7.092,2.058]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [-4.151,3.575,-0.55],
      [5.404,0.773,-0.55],
      [4.201,-3.554,-0.55],
      [-4.652,-1.004,-0.55],
      [-4.625,-0.786,-0.55],
      [-5.358,-0.582,-0.55],
      [-1.59,-1.886,-0.55],
      [4.9,-1.039,-0.55],
      [-5.358,-0.582,12.357],
      [-4.625,-0.786,12.36],
      [-4.652,-1.004,12.364],
      [5.404,0.773,12.33],
      [-4.151,3.575,12.286],
      [4.201,-3.554,14.957],
      [4.9,-1.039,12.361],
      [4.9,-1.039,14.932],
      [-1.59,-1.886,12.378],
      [-1.107,-0.134,14.976],
      [-1.107,-0.134,12.348],
      [-1.59,-1.886,14.994],
      [-0.169,-0.402,12.352],
      [-0.169,-0.402,14.97],
    ],
    faces: [
      [4,6,3],
      [4,5,0],
      [6,1,7],
      [6,7,2],
      [1,6,0],
      [0,6,4],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [0,12,1],
      [11,1,12],
      [14,15,13],
      [2,7,14],
      [14,13,2],
      [1,11,7],
      [14,7,11],
      [12,0,5],
      [5,8,12],
      [10,3,6],
      [6,16,10],
      [17,18,16],
      [16,19,17],
      [16,6,2],
      [16,13,19],
      [13,16,2],
      [20,21,15],
      [15,14,20],
      [18,17,21],
      [21,20,18],
      [10,16,9],
      [12,8,9],
      [14,11,20],
      [18,20,12],
      [18,9,16],
      [11,12,20],
      [12,9,18],
      [13,15,21],
      [17,19,21],
      [13,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.155,3.568],[-5.42,-0.79]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.92,0.65],[6.93,8.77,0.65],[9.78,11.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.26,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-21-amsterdam",
  name: "Brantasgracht 21",
  description: "De gevel aan de waterzijde is circa 4,54 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
