// Nassaukade 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153376",
  origin: [120390.33,488260.52],
  groundHeight: 43.965,
  groundSamplePoints: [[7.336,1.511],[7.309,-0.026],[7.363,3.048],[8.386,1.492]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [6.023,1.438,-0.55],
      [5.931,-1.539,-0.55],
      [-5.228,-4.528,-0.55],
      [-6.759,1.182,-0.55],
      [6.04,4.611,-0.55],
      [5.931,-1.539,16.763],
      [6.023,1.438,16.781],
      [-6.759,1.182,16.477],
      [-5.228,-4.528,16.483],
      [6.04,4.611,16.798],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [7,3,2],
      [2,8,7],
      [8,2,1],
      [1,5,8],
      [3,7,4],
      [9,4,7],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.932,-1.539],[6.041,4.609]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.54,0.65],[7.55,9.72,0.65],[10.73,12.9,0.65],[13.91,16.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.72,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-56-amsterdam",
  name: "Nassaukade 56",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01322/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
