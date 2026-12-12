// Teldershof 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238981",
  origin: [115000.8,488180.83],
  groundHeight: 43.393,
  groundSamplePoints: [[4.292,2.892],[5.342,2.911]],
  groundNapM: 0.403,
  parts: [
  {
    vertices: [
      [-3.101,5.572,-0.55],
      [2.894,5.683,-0.55],
      [3.105,-5.566,-0.55],
      [-2.892,-5.678,-0.55],
      [3.0,0.023,-0.55],
      [-2.996,-0.073,-0.55],
      [2.894,5.683,5.635],
      [-3.101,5.572,5.631],
      [-2.996,-0.073,7.196],
      [-2.892,-5.678,5.541],
      [3.105,-5.566,5.555],
      [3.0,0.023,7.204],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [9,10,11],
      [11,8,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.89,5.679],[-3.105,5.567]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72],[3.78,5.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.74,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-74-amsterdam",
  name: "Teldershof 74",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240919_0948_Track25_Sphere_00106/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
