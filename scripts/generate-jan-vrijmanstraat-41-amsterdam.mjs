// Jan Vrijmanstraat 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166504",
  origin: [128711.32,484823.84],
  groundHeight: 44.956,
  groundSamplePoints: [[4.525,5.149],[5.539,4.256],[3.511,6.042],[5.219,5.937]],
  groundNapM: 1.966,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.591,-5.927,-0.55],
      [-5.656,-2.343,-0.55],
      [1.606,5.922,-0.55],
      [5.661,2.351,-0.55],
      [-5.656,-2.343,9.159],
      [-1.591,-5.927,9.144],
      [5.661,2.351,8.988],
      [1.606,5.922,9.002],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.661,2.35],[1.605,5.922]],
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
  slug: "jan-vrijmanstraat-41-amsterdam",
  name: "Jan Vrijmanstraat 41",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000147/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
