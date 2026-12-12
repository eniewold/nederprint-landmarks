// Jan Vrijmanstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152299",
  origin: [128637.18,484888.99],
  groundHeight: 44.896,
  groundSamplePoints: [[4.534,5.171],[5.544,4.281],[3.523,6.061],[5.228,5.959]],
  groundNapM: 1.906,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.611,-5.934,-0.55],
      [-5.679,-2.381,-0.55],
      [1.62,5.935,-0.55],
      [5.662,2.374,-0.55],
      [-5.679,-2.381,9.165],
      [-1.611,-5.934,9.167],
      [5.662,2.374,8.994],
      [1.62,5.935,8.992],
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
    line: [[5.663,2.378],[1.62,5.938]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.64,0.65],[6.65,8.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-13-amsterdam",
  name: "Jan Vrijmanstraat 13",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
