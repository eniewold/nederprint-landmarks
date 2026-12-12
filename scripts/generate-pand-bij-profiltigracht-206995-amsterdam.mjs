// Pand bij Profiltigracht (206995) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012206995",
  origin: [128540.74,485484.09],
  groundHeight: 43.931,
  groundSamplePoints: [[1.967,4.299],[-3.959,-2.451]],
  groundNapM: 0.941,
  parts: [
  {
    vertices: [
      [-4.149,-0.488,-0.55],
      [0.022,4.251,-0.55],
      [0.179,4.113,-0.55],
      [0.1,4.023,-0.55],
      [4.153,0.454,-0.55],
      [0.157,-4.027,-0.55],
      [0.307,-4.158,-0.55],
      [0.183,-4.3,-0.55],
      [4.153,0.454,5.719],
      [0.1,4.023,5.752],
      [0.157,-4.027,5.741],
      [0.022,4.251,5.753],
      [-4.149,-0.488,5.776],
      [0.183,-4.3,5.74],
      [0.307,-4.158,5.74],
      [0.179,4.113,5.752],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,3,0],
      [5,7,0],
      [0,3,5],
      [3,9,8],
      [8,4,3],
      [4,8,5],
      [10,5,8],
      [11,1,0],
      [0,12,11],
      [6,14,13],
      [13,7,6],
      [5,10,14],
      [14,6,5],
      [2,15,9],
      [9,3,2],
      [1,11,15],
      [15,2,1],
      [13,0,7],
      [0,13,12],
      [15,11,9],
      [10,8,9],
      [13,14,10],
      [12,9,11],
      [12,13,10],
      [10,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.021,4.254],[-4.15,-0.484]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.72,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-profiltigracht-206995-amsterdam",
  name: "Pand bij Profiltigracht (206995)",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00109/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
