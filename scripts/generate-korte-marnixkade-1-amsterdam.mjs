// Korte Marnixkade 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168727",
  origin: [120632.8,488647.08],
  groundHeight: 44.632,
  groundSamplePoints: [[-4.175,1.686],[-3.74,2.777],[-4.611,0.595],[-5.151,2.075]],
  groundNapM: 1.642,
  parts: [
  {
    vertices: [
      [2.126,-3.284,-0.55],
      [-3.792,-0.994,-0.55],
      [-2.05,3.371,-0.55],
      [3.818,0.867,-0.55],
      [-3.792,-0.994,18.81],
      [2.126,-3.284,18.2],
      [3.818,0.867,18.227],
      [-2.05,3.371,18.842],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.051,3.369],[-3.792,-0.997]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.15,0.65],[7.16,9.14,0.65],[10.15,12.13,0.65],[13.14,15.12,0.65],[16.13,18.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.75,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixkade-1-amsterdam",
  name: "Korte Marnixkade 1",
  description: "De gevel aan de waterzijde is circa 4,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
