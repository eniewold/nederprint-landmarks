// Nassaukade 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153063",
  origin: [120389.03,488278.47],
  groundHeight: 44.41,
  groundSamplePoints: [[7.499,1.759],[7.336,3.239],[7.663,0.279],[8.543,1.875]],
  groundNapM: 1.42,
  parts: [
  {
    vertices: [
      [-6.914,1.158,-0.55],
      [5.83,4.572,-0.55],
      [6.484,-1.348,-0.55],
      [-5.391,-4.529,-0.55],
      [5.83,4.572,16.422],
      [-6.914,1.158,15.94],
      [6.484,-1.348,16.399],
      [-5.391,-4.529,15.95],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.485,-1.349],[5.83,4.57]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.39,0.65],[7.4,9.5,0.65],[10.51,12.61,0.65],[13.62,15.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.35,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-53-amsterdam",
  name: "Nassaukade 53",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01318/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
