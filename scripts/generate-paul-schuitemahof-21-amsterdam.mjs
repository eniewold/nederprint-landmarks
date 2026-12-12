// Paul Schuitemahof 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121953",
  origin: [128402.74,485632.5],
  groundHeight: 42.699,
  groundSamplePoints: [[4.474,5.077],[3.347,6.066],[5.601,4.088]],
  groundNapM: -0.291,
  parts: [
  {
    vertices: [
      [1.329,6.036,-0.55],
      [5.838,2.08,-0.55],
      [-1.317,-6.038,-0.55],
      [-5.831,-2.077,-0.55],
      [-3.184,0.922,-0.55],
      [1.168,-3.22,-0.55],
      [-2.253,0.298,13.649],
      [-2.253,0.298,10.757],
      [-1.461,0.733,10.736],
      [-1.461,0.733,13.651],
      [-3.184,0.922,13.656],
      [-3.184,0.922,10.764],
      [-1.317,-6.038,10.842],
      [1.168,-3.22,10.752],
      [5.838,2.08,13.647],
      [1.329,6.036,13.69],
      [-5.831,-2.077,10.859],
      [1.168,-3.22,13.612],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [6,11,7],
      [11,6,10],
      [5,13,2],
      [12,2,13],
      [0,15,14],
      [14,1,0],
      [12,3,2],
      [3,12,16],
      [1,14,13],
      [13,5,1],
      [17,13,14],
      [17,8,13],
      [8,17,9],
      [11,0,4],
      [11,10,15],
      [0,11,15],
      [11,4,3],
      [3,16,11],
      [17,14,9],
      [10,6,9],
      [15,9,14],
      [15,10,9],
      [13,8,7],
      [16,12,7],
      [7,11,16],
      [13,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.838,2.084],[1.329,6.04]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.5,0.72],[4.69,6.87,0.65],[7.88,10.06,0.65],[11.07,13.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.61,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-21-amsterdam",
  name: "Paul Schuitemahof 21",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
