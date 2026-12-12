// Egelantiersgracht 197 · pand 174261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174261",
  origin: [120370.65,487601.23],
  groundHeight: 43.459,
  groundSamplePoints: [[-2.657,7.401],[-1.299,7.895],[-4.015,6.908],[-3.016,8.388]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [0.524,7.11,-0.55],
      [4.942,-5.124,-0.55],
      [-0.554,-7.123,-0.55],
      [-4.909,5.136,-0.55],
      [-2.595,-1.379,-0.55],
      [-3.516,1.216,-0.55],
      [-0.51,6.735,-0.55],
      [3.805,-5.538,-0.55],
      [3.805,-5.538,11.368],
      [4.942,-5.124,8.958],
      [-2.595,-1.379,11.712],
      [-2.595,-1.379,9.082],
      [-0.554,-7.123,11.641],
      [-1.139,-0.862,11.621],
      [-4.909,5.136,11.793],
      [-3.516,1.216,9.092],
      [-3.516,1.216,11.744],
      [-2.002,1.604,11.651],
      [-0.51,6.735,11.517],
      [0.524,7.11,9.327],
    ],
    faces: [
      [5,3,6],
      [4,0,1],
      [4,7,2],
      [0,4,5],
      [0,5,6],
      [4,1,7],
      [9,7,1],
      [7,9,8],
      [11,4,2],
      [11,12,10],
      [12,11,2],
      [10,13,11],
      [15,3,5],
      [15,16,14],
      [3,15,14],
      [16,15,17],
      [3,14,18],
      [18,6,3],
      [0,19,9],
      [9,1,0],
      [8,2,7],
      [2,8,12],
      [6,18,19],
      [19,0,6],
      [11,5,4],
      [5,11,15],
      [13,17,15],
      [15,11,13],
      [10,12,13],
      [14,16,17],
      [8,13,12],
      [18,14,17],
      [13,8,18],
      [18,17,13],
      [9,19,18],
      [18,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.52,7.12],[-4.912,5.145]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.18,0.72],[5.26,7.59,0.58],[8.49,10.82,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.46,
    sill: true,
    ledge: 4.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-197-12174261-amsterdam",
  name: "Egelantiersgracht 197 · pand 174261",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00632/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
