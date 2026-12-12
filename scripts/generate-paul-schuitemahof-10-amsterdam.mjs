// Paul Schuitemahof 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099267",
  origin: [128372.32,485633.82],
  groundHeight: 43.938,
  groundSamplePoints: [[4.46,5.077],[5.477,4.185],[3.442,5.97],[5.152,5.867]],
  groundNapM: 0.948,
  parts: [
  {
    vertices: [
      [1.535,5.844,-0.55],
      [5.604,2.275,-0.55],
      [-1.538,-5.858,-0.55],
      [-5.607,-2.287,-0.55],
      [5.604,2.275,8.701],
      [1.535,5.844,8.688],
      [-1.538,-5.858,8.707],
      [-5.607,-2.287,8.694],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[5.604,2.278],[1.535,5.847]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.95,0.72],[3.99,5.57,0.65],[6.6,8.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.65,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-10-amsterdam",
  name: "Paul Schuitemahof 10",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/11/28/TMX7316010203-001472/pano_0001_000989/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
