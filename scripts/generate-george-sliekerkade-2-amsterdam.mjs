// George Sliekerkade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130180",
  origin: [128718.96,485023.06],
  groundHeight: 44.625,
  groundSamplePoints: [[-4.853,4.271],[-5.691,3.317],[-4.015,5.224],[-5.642,4.964]],
  groundNapM: 1.635,
  parts: [
  {
    vertices: [
      [5.522,-1.47,-0.55],
      [2.178,-5.282,-0.55],
      [-5.516,1.468,-0.55],
      [-2.164,5.284,-0.55],
      [2.178,-5.282,6.23],
      [5.522,-1.47,6.161],
      [-2.164,5.284,6.244],
      [-5.516,1.468,6.313],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.163,5.287],[-5.515,1.472]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.22,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-2-amsterdam",
  name: "George Sliekerkade 2",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
