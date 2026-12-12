// Bloemgracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173044",
  origin: [120641.81,487619.58],
  groundHeight: 43.452,
  groundSamplePoints: [[4.315,-12.093],[3.182,-12.486],[5.448,-11.7],[4.659,-13.085]],
  groundNapM: 0.462,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 46 m².",
  parts: [
  {
    vertices: [
      [1.609,-11.595,-0.55],
      [-2.947,1.128,-0.55],
      [1.972,1.612,-0.55],
      [6.141,-10.024,-0.55],
      [5.727,-8.871,-0.55],
      [5.518,-10.24,-0.55],
      [5.518,-10.24,13.901],
      [6.141,-10.024,13.878],
      [1.972,1.612,15.944],
      [-2.947,1.128,15.891],
      [5.518,-10.24,16.465],
      [5.172,-9.073,16.414],
      [1.609,-11.595,16.461],
      [5.727,-8.871,16.414],
    ],
    faces: [
      [0,2,4],
      [4,3,5],
      [2,0,1],
      [0,4,5],
      [7,5,3],
      [5,7,6],
      [1,9,2],
      [8,2,9],
      [6,11,10],
      [6,0,5],
      [6,10,12],
      [0,6,12],
      [9,1,0],
      [0,12,9],
      [2,8,4],
      [13,4,8],
      [4,13,7],
      [7,3,4],
      [12,10,11],
      [8,9,11],
      [11,13,8],
      [12,11,9],
      [6,13,11],
      [13,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.607,-11.603],[6.139,-10.032]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.31,6.41,0.65],[7.42,9.53,0.65],[10.54,12.64,0.65],[13.65,15.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.4,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-18-amsterdam",
  name: "Bloemgracht 18",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00826/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
