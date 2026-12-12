// Egelantiersgracht 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174972",
  origin: [120668.83,487704.24],
  groundHeight: 43.256,
  groundSamplePoints: [[-2.735,7.368],[-3.675,7.049],[-1.795,7.686],[-3.072,8.362]],
  groundNapM: 0.266,
  parts: [
  {
    vertices: [
      [4.172,-5.367,-0.55],
      [0.461,-6.774,-0.55],
      [-4.181,5.459,-0.55],
      [-0.42,6.734,-0.55],
      [0.461,-6.774,8.68],
      [4.172,-5.367,8.719],
      [-0.42,6.734,8.958],
      [-4.181,5.459,8.922],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.422,6.726],[-4.182,5.452]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.03,0.72],[3.79,5.43,0.65],[6.51,8.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-33-amsterdam",
  name: "Egelantiersgracht 33",
  description: "De gevel aan de waterzijde is circa 3,97 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01199/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
