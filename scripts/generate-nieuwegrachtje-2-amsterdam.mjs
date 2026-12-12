// Nieuwegrachtje 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181210",
  origin: [122383.56,487095.6],
  groundHeight: 43.363,
  groundSamplePoints: [[4.394,3.923],[5.444,2.986],[3.344,4.86],[5.093,4.707]],
  groundNapM: 0.373,
  parts: [
  {
    vertices: [
      [1.396,4.776,-0.55],
      [5.596,1.028,-0.55],
      [-1.132,-4.985,-0.55],
      [-5.634,-0.625,-0.55],
      [3.413,2.976,-0.55],
      [-3.437,-2.753,-0.55],
      [-3.437,-2.753,15.947],
      [-1.132,-4.985,13.09],
      [1.396,4.776,13.518],
      [-5.634,-0.625,13.195],
      [5.596,1.028,13.345],
      [3.413,2.976,15.938],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,5,2],
      [5,7,6],
      [3,9,0],
      [8,0,9],
      [9,3,5],
      [5,6,9],
      [7,2,1],
      [1,10,7],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.596,1.042],[1.395,4.79]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.84,0.72],[4.92,7.14,0.58],[8.04,10.25,0.58],[11.15,13.36,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.0,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwegrachtje-2-amsterdam",
  name: "Nieuwegrachtje 2",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04094/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
