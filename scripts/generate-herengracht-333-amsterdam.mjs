// Herengracht 333 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171896",
  origin: [120948.45,486972.63],
  groundHeight: 43.64,
  groundSamplePoints: [[-6.409,0.621],[-6.498,-0.546],[-6.321,1.788],[-7.456,0.7]],
  groundNapM: 0.65,
  parts: [
  {
    vertices: [
      [4.833,-2.831,-0.55],
      [-5.239,-1.799,-0.55],
      [-4.886,2.869,-0.55],
      [5.323,1.788,-0.55],
      [1.88,-2.528,-0.55],
      [2.727,2.063,-0.55],
      [-4.984,1.565,-0.55],
      [-0.582,2.413,-0.55],
      [5.323,1.788,11.408],
      [2.727,2.063,11.561],
      [2.727,2.063,15.06],
      [-0.582,2.413,12.834],
      [-0.582,2.413,15.087],
      [1.88,-2.528,14.894],
      [1.88,-2.528,11.605],
      [4.833,-2.831,11.43],
      [-4.984,1.565,15.076],
      [-4.984,1.565,12.848],
      [-5.239,-1.799,14.953],
      [-4.886,2.869,12.895],
    ],
    faces: [
      [6,2,7],
      [0,5,3],
      [5,0,4],
      [7,1,6],
      [4,7,5],
      [1,7,4],
      [5,9,8],
      [8,3,5],
      [11,12,10],
      [5,7,9],
      [11,10,9],
      [11,9,7],
      [9,10,13],
      [13,14,9],
      [3,8,0],
      [15,0,8],
      [17,6,1],
      [17,18,16],
      [18,17,1],
      [14,1,4],
      [14,13,18],
      [1,14,18],
      [15,4,0],
      [4,15,14],
      [2,19,11],
      [11,7,2],
      [17,2,6],
      [2,17,19],
      [17,16,12],
      [12,11,17],
      [8,9,15],
      [14,15,9],
      [11,19,17],
      [13,10,12],
      [16,18,12],
      [13,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.886,2.853],[-5.24,-1.815]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.91,0.72],[5.99,8.78,0.58],[9.68,12.47,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.83,
    sill: true,
    ledge: 5.15,
    top: {"center":2.34,"width":3.6,"peak":15.22,"eave":12.68,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-333-amsterdam",
  name: "Herengracht 333",
  description: "De gevel aan de waterzijde is circa 4,68 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01949/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
