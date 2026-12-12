// Amstel 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171617",
  origin: [122053.95,486253.1],
  groundHeight: 43.871,
  groundSamplePoints: [[1.071,-3.741],[-1.663,-4.53],[3.805,-2.953],[1.362,-4.75]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [-6.21,0.769,-0.55],
      [4.734,4.056,-0.55],
      [6.164,-0.867,-0.55],
      [4.939,-1.201,-0.55],
      [-4.771,-4.02,-0.55],
      [5.511,1.382,-0.55],
      [-5.417,-1.871,-0.55],
      [-5.417,-1.871,14.766],
      [-4.771,-4.02,11.793],
      [-6.21,0.769,11.084],
      [4.939,-1.201,11.713],
      [6.164,-0.867,11.676],
      [5.511,1.382,14.777],
      [4.734,4.056,11.058],
    ],
    faces: [
      [3,1,5],
      [5,2,3],
      [3,4,6],
      [1,3,0],
      [0,3,6],
      [8,6,4],
      [6,8,7],
      [9,0,6],
      [6,7,9],
      [11,3,2],
      [3,11,10],
      [10,4,3],
      [4,10,8],
      [5,12,11],
      [11,2,5],
      [1,13,5],
      [12,5,13],
      [0,9,13],
      [13,1,0],
      [12,7,8],
      [10,11,12],
      [12,8,10],
      [7,12,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.771,-4.021],[6.165,-0.867]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,4.76,0.72],[5.35,7.99,0.58],[8.81,11.44,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.36,
    sill: true,
    ledge: 5.0,
  },
  {
    line: [[-6.209,0.769],[-4.771,-4.021]],
    margin: 0.4,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.34,0.58],[4.42,6.26,0.58],[7.16,9.01,0.58],[9.91,11.75,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-101-amsterdam",
  name: "Amstel 101",
  description: "De gevel aan de waterzijde is circa 11,38 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00491/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
