// Sarphatistraat 522–526 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180657",
  origin: [123188.71,486342.8],
  groundHeight: 44.651,
  groundSamplePoints: [[-4.359,6.659],[-5.616,5.864],[-3.103,7.453],[-4.92,7.546]],
  groundNapM: 1.661,
  parts: [
  {
    vertices: [
      [6.136,-3.919,-0.55],
      [1.173,-7.189,-0.55],
      [-6.154,3.928,-0.55],
      [-1.184,7.188,-0.55],
      [1.173,-7.189,14.183],
      [6.136,-3.919,14.188],
      [-1.184,7.188,14.042],
      [-6.154,3.928,14.037],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.125,7.106],[-6.151,3.929]],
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
  slug: "sarphatistraat-522526-amsterdam",
  name: "Sarphatistraat 522–526",
  description: "De gevel aan de waterzijde is circa 5,95 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
