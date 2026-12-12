// Oudezijds Voorburgwal 326 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179528",
  origin: [121412.53,486964.63],
  groundHeight: 44.044,
  groundSamplePoints: [[4.577,-0.647],[4.274,-2.634],[4.88,1.341],[5.615,-0.805]],
  groundNapM: 1.054,
  parts: [
  {
    vertices: [
      [-2.634,4.454,-0.55],
      [3.846,3.521,-0.55],
      [2.633,-4.428,-0.55],
      [-3.837,-3.626,-0.55],
      [3.846,3.521,15.87],
      [-2.634,4.454,15.941],
      [2.633,-4.428,15.827],
      [-3.837,-3.626,15.898],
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
    line: [[2.636,-4.418],[3.849,3.532]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.5,0.58],[7.4,9.39,0.58],[10.29,12.28,0.58],[13.18,15.16,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.8,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-326-amsterdam",
  name: "Oudezijds Voorburgwal 326",
  description: "De gevel aan de waterzijde is circa 8,04 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02178/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
