// Korte Marnixstraat 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176972",
  origin: [120674.83,488594.54],
  groundHeight: 43.732,
  groundSamplePoints: [[-2.418,-3.606],[-1.265,-4.546],[-3.081,-4.42],[-1.928,-5.36]],
  groundNapM: 0.742,
  parts: [
  {
    vertices: [
      [-3.87,-0.677,-0.55],
      [-1.506,5.027,-0.55],
      [4.467,-0.48,-0.55],
      [0.742,-4.436,-0.55],
      [-0.273,-3.609,-0.55],
      [-3.107,1.166,-0.55],
      [-3.107,1.166,13.819],
      [-3.87,-0.677,14.293],
      [-1.506,5.027,16.71],
      [-3.107,1.166,16.608],
      [-0.083,-3.571,16.632],
      [-0.083,-3.571,14.196],
      [-0.273,-3.609,14.235],
      [-0.273,-3.609,16.625],
      [4.467,-0.48,16.811],
      [0.742,-4.436,16.644],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [2,3,4],
      [4,5,2],
      [6,5,0],
      [0,7,6],
      [6,1,5],
      [6,9,8],
      [1,6,8],
      [12,13,10],
      [10,11,12],
      [9,6,11],
      [11,10,9],
      [1,8,2],
      [14,2,8],
      [12,4,3],
      [12,15,13],
      [15,12,3],
      [2,14,15],
      [15,3,2],
      [12,0,4],
      [0,12,7],
      [10,13,15],
      [8,9,14],
      [15,14,10],
      [10,14,9],
      [11,6,12],
      [7,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.871,-0.68],[0.741,-4.439]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.9,0.72],[4.98,7.23,0.58],[8.13,10.39,0.58],[11.29,13.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.18,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-7-amsterdam",
  name: "Korte Marnixstraat 7",
  description: "De gevel aan de waterzijde is circa 5,95 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
