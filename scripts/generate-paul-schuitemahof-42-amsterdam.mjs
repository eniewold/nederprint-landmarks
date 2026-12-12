// Paul Schuitemahof 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139623",
  origin: [128448.91,485567.83],
  groundHeight: 43.914,
  groundSamplePoints: [[3.767,4.287],[4.831,3.351],[2.702,5.223],[4.46,5.076]],
  groundNapM: 0.924,
  parts: [
  {
    vertices: [
      [0.746,5.142,-0.55],
      [5.004,1.397,-0.55],
      [-0.811,-5.22,-0.55],
      [-1.164,-4.91,-0.55],
      [-1.092,-4.826,-0.55],
      [-4.996,-1.401,-0.55],
      [5.004,1.397,8.995],
      [0.746,5.142,8.914],
      [-4.996,-1.401,8.827],
      [-1.092,-4.826,8.9],
      [-1.164,-4.91,8.899],
      [-0.811,-5.22,8.906],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.004,1.401],[0.746,5.146]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-42-amsterdam",
  name: "Paul Schuitemahof 42",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/11/28/TMX7316010203-001472/pano_0001_000963/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
