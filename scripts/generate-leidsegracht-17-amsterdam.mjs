// Leidsegracht 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169436",
  origin: [120853.15,486684.27],
  groundHeight: 43.905,
  groundSamplePoints: [[-5.238,9.24],[-6.592,8.463],[-3.884,10.018],[-5.761,10.151]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [-1.096,-4.215,-0.55],
      [-7.275,6.5,-0.55],
      [-1.859,9.608,-0.55],
      [5.416,-3.467,-0.55],
      [7.257,-6.732,-0.55],
      [1.893,-9.624,-0.55],
      [5.878,-4.286,-0.55],
      [-0.859,-4.642,-0.55],
      [7.257,-6.732,2.658],
      [5.878,-4.286,2.645],
      [5.493,-4.507,19.462],
      [5.493,-4.507,2.649],
      [5.878,-4.286,19.463],
      [-7.275,6.5,19.635],
      [-1.096,-4.215,19.491],
      [-1.859,9.608,19.649],
      [-0.859,-4.642,2.693],
      [1.893,-9.624,2.721],
      [5.416,-3.467,19.474],
      [-0.001,-3.843,19.491],
      [-0.001,-3.843,2.68],
      [-0.859,-4.642,19.485],
    ],
    faces: [
      [0,1,2],
      [5,6,4],
      [6,5,7],
      [3,0,2],
      [6,7,3],
      [0,3,7],
      [6,9,4],
      [8,4,9],
      [12,11,9],
      [11,12,10],
      [14,1,0],
      [1,14,13],
      [1,13,2],
      [15,2,13],
      [16,7,5],
      [5,17,16],
      [8,5,4],
      [5,8,17],
      [2,15,18],
      [18,3,2],
      [10,20,11],
      [20,10,19],
      [19,16,20],
      [16,19,21],
      [16,0,7],
      [16,21,14],
      [0,16,14],
      [3,18,9],
      [9,6,3],
      [12,9,18],
      [8,9,11],
      [16,17,20],
      [11,20,17],
      [8,11,17],
      [19,10,18],
      [14,21,19],
      [15,13,19],
      [12,18,10],
      [14,19,13],
      [19,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.858,9.624],[-7.274,6.515]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.59,0.72],[4.67,6.8,0.58],[7.7,9.84,0.58],[10.74,12.88,0.58],[13.78,15.92,0.58],[16.82,18.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 19.59,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-17-amsterdam",
  name: "Leidsegracht 17",
  description: "De gevel aan de waterzijde is circa 6,24 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track19_Sphere_00036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
