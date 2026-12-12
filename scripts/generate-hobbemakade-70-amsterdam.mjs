// Hobbemakade 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152297",
  origin: [120867.24,485193.75],
  groundHeight: 44.204,
  groundSamplePoints: [[6.736,1.46],[6.703,0.077],[6.768,2.844],[7.785,1.436]],
  groundNapM: 1.214,
  parts: [
  {
    vertices: [
      [5.32,-1.291,-0.55],
      [-5.455,-4.172,-0.55],
      [-6.009,-2.403,-0.55],
      [-4.796,-2.015,-0.55],
      [-5.752,1.03,-0.55],
      [-5.16,1.189,-0.55],
      [5.45,4.243,-0.55],
      [4.448,-1.524,-0.55],
      [4.569,3.991,-0.55],
      [-5.16,1.189,14.829],
      [-5.752,1.03,14.815],
      [-4.796,-2.015,14.823],
      [-6.009,-2.403,14.793],
      [-5.455,-4.172,14.798],
      [4.448,-1.524,15.037],
      [5.45,4.243,12.301],
      [4.569,3.991,15.065],
      [5.32,-1.291,12.298],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,8,6],
      [8,0,7],
      [1,3,7],
      [7,5,8],
      [5,7,3],
      [4,10,5],
      [9,5,10],
      [10,4,3],
      [3,11,10],
      [2,12,3],
      [11,3,12],
      [13,1,7],
      [7,14,13],
      [12,2,1],
      [1,13,12],
      [8,16,15],
      [15,6,8],
      [6,15,17],
      [17,0,6],
      [5,9,8],
      [16,8,9],
      [17,7,0],
      [7,17,14],
      [12,13,11],
      [9,10,11],
      [14,16,9],
      [14,11,13],
      [14,9,11],
      [15,16,17],
      [14,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.321,-1.275],[5.451,4.259]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.82,0.72],[4.9,7.1,0.58],[8.0,10.2,0.58],[11.1,13.29,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.93,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-70-amsterdam",
  name: "Hobbemakade 70",
  description: "De gevel aan de waterzijde is circa 5,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-27-21_00785/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
