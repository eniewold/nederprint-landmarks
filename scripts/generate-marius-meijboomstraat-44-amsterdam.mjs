// Marius Meijboomstraat 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012131668",
  origin: [129303.09,484852.54],
  groundHeight: 45.243,
  groundSamplePoints: [[4.388,5.0],[5.403,4.109],[3.373,5.891],[5.081,5.789]],
  groundNapM: 2.253,
  parts: [
  {
    vertices: [
      [1.468,5.77,-0.55],
      [5.527,2.204,-0.55],
      [-1.453,-5.76,-0.55],
      [-5.525,-2.208,-0.55],
      [2.253,-1.531,-0.55],
      [-1.505,2.378,-0.55],
      [5.527,2.204,9.144],
      [1.468,5.77,9.151],
      [-1.505,2.378,6.134],
      [-1.505,2.378,9.127],
      [2.253,-1.531,6.124],
      [2.253,-1.531,9.117],
      [-5.525,-2.208,6.166],
      [-1.453,-5.76,6.154],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [8,5,3],
      [3,12,8],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.527,2.203],[1.467,5.768]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.1,0.72],[4.2,5.92,0.65],[6.97,8.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-44-amsterdam",
  name: "Marius Meijboomstraat 44",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00235/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
