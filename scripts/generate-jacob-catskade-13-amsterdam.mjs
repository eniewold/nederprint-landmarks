// Jacob Catskade 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156992",
  origin: [120348.52,488273.07],
  groundHeight: 43.645,
  groundSamplePoints: [[-2.702,7.052],[-4.1,6.508],[-1.305,7.597],[-3.084,8.031]],
  groundNapM: 0.655,
  parts: [
  {
    vertices: [
      [-5.007,4.706,-0.55],
      [0.582,6.885,-0.55],
      [5.012,-4.732,-0.55],
      [-0.593,-6.871,-0.55],
      [0.582,6.885,16.099],
      [-5.007,4.706,16.089],
      [5.012,-4.732,15.186],
      [-0.593,-6.871,15.18],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.583,6.884],[-5.007,4.705]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,6.26,0.65],[7.27,9.31,0.65],[10.32,12.35,0.65],[13.36,15.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.03,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-13-amsterdam",
  name: "Jacob Catskade 13",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00319/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
