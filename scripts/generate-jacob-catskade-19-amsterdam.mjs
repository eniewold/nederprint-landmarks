// Jacob Catskade 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153461",
  origin: [120331.72,488266.68],
  groundHeight: 43.469,
  groundSamplePoints: [[-2.645,7.055],[-1.212,7.585],[-4.079,6.524],[-3.01,8.039]],
  groundNapM: 0.479,
  parts: [
  {
    vertices: [
      [4.993,-4.757,-0.55],
      [-0.613,-6.893,-0.55],
      [-5.044,4.729,-0.55],
      [0.69,6.851,-0.55],
      [-0.613,-6.893,15.85],
      [4.993,-4.757,15.9],
      [0.69,6.851,16.745],
      [-5.044,4.729,16.697],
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
    line: [[0.69,6.85],[-5.043,4.727]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.45,3.89,0.72],[4.89,7.83,0.65],[8.84,11.78,0.65],[12.79,15.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.65,
    sill: false,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-19-amsterdam",
  name: "Jacob Catskade 19",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00323/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
