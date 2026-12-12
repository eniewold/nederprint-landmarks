// Jacob Catskade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161435",
  origin: [120363.94,488279.01],
  groundHeight: 43.937,
  groundSamplePoints: [[-2.722,7.111],[-1.461,7.6],[-3.983,6.622],[-3.102,8.09]],
  groundNapM: 0.947,
  parts: [
  {
    vertices: [
      [-4.757,4.874,-0.55],
      [0.287,6.831,-0.55],
      [4.758,-4.89,-0.55],
      [-0.298,-6.818,-0.55],
      [0.287,6.831,15.913],
      [-4.757,4.874,15.984],
      [4.758,-4.89,15.015],
      [-0.298,-6.818,15.089],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.288,6.831],[-4.756,4.874]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.5,0.72],[4.69,7.44,0.65],[8.45,11.19,0.65],[12.2,14.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.87,
    sill: false,
    ledge: 4.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-7-amsterdam",
  name: "Jacob Catskade 7",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00316/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
