// Jan Vrijmanstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160671",
  origin: [128641.26,484885.41],
  groundHeight: 44.941,
  groundSamplePoints: [[4.526,5.167],[3.5,6.069],[5.552,4.265],[5.22,5.956]],
  groundNapM: 1.951,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.595,-5.945,-0.55],
      [-5.691,-2.349,-0.55],
      [1.582,5.959,-0.55],
      [5.686,2.35,-0.55],
      [-5.691,-2.349,9.144],
      [-1.595,-5.945,9.153],
      [5.686,2.35,8.955],
      [1.582,5.959,8.945],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[5.686,2.349],[1.583,5.958]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.61,0.65],[6.62,8.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.92,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-15-amsterdam",
  name: "Jan Vrijmanstraat 15",
  description: "De gevel aan de waterzijde is circa 5,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
