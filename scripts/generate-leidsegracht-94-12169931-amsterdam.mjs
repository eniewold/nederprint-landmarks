// Leidsegracht 94 · pand 169931 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169931",
  origin: [120537.44,486562.48],
  groundHeight: 43.875,
  groundSamplePoints: [[4.312,-8.002],[2.925,-8.795],[5.699,-7.21],[4.833,-8.914]],
  groundNapM: 0.885,
  parts: [
  {
    vertices: [
      [6.417,-5.247,-0.55],
      [0.868,-8.418,-0.55],
      [-5.933,4.078,-0.55],
      [-2.554,5.818,-0.55],
      [-4.291,9.008,-0.55],
      [-2.334,10.017,-0.55],
      [-2.72,5.733,-0.55],
      [-0.763,7.276,-0.55],
      [-2.554,5.818,6.004],
      [-2.72,5.733,6.007],
      [-4.291,9.008,6.042],
      [-2.334,10.017,6.007],
      [0.868,-8.418,18.715],
      [6.417,-5.247,18.691],
      [-5.933,4.078,18.769],
      [-0.763,7.276,5.974],
      [-0.763,7.276,18.747],
      [-2.624,5.556,6.005],
      [-2.624,5.556,18.754],
      [-2.72,5.733,18.755],
    ],
    faces: [
      [7,4,5],
      [6,0,1],
      [1,2,6],
      [4,7,3],
      [0,6,3],
      [0,3,7],
      [6,9,8],
      [8,3,6],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [13,1,0],
      [1,13,12],
      [12,2,1],
      [2,12,14],
      [5,11,15],
      [15,7,5],
      [15,16,13],
      [0,7,15],
      [15,13,0],
      [17,18,16],
      [16,15,17],
      [9,19,18],
      [18,17,9],
      [2,14,9],
      [9,6,2],
      [19,9,14],
      [11,10,15],
      [8,9,17],
      [8,15,10],
      [8,17,15],
      [13,16,18],
      [14,12,18],
      [18,19,14],
      [13,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.868,-8.415],[6.417,-5.245]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.46,0.58],[7.36,9.35,0.58],[10.25,12.24,0.58],[13.14,15.13,0.58],[16.03,18.02,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.66,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-94-12169931-amsterdam",
  name: "Leidsegracht 94 · pand 169931",
  description: "De gevel aan de waterzijde is circa 6,39 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track06_Sphere_00760/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
