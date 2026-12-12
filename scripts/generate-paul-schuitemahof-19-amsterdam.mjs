// Paul Schuitemahof 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112594",
  origin: [128398.23,485636.46],
  groundHeight: 42.893,
  groundSamplePoints: [[4.476,5.073],[3.349,6.062],[5.603,4.084]],
  groundNapM: -0.097,
  parts: [
  {
    vertices: [
      [1.331,6.033,-0.55],
      [5.839,2.076,-0.55],
      [-1.321,-6.037,-0.55],
      [-5.837,-2.076,-0.55],
      [-3.844,0.177,-0.55],
      [1.296,-3.072,-0.55],
      [1.331,6.033,13.489],
      [-3.844,0.177,10.545],
      [-3.844,0.177,13.348],
      [-1.431,0.407,10.566],
      [-1.431,0.407,13.398],
      [-5.837,-2.076,10.535],
      [5.839,2.076,13.556],
      [-1.321,-6.037,10.591],
      [1.296,-3.072,10.604],
      [1.296,-3.072,13.432],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [10,9,14],
      [14,15,10],
      [1,12,14],
      [14,5,1],
      [15,14,12],
      [5,14,13],
      [13,2,5],
      [6,8,10],
      [15,12,10],
      [6,10,12],
      [7,11,13],
      [14,9,13],
      [7,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.839,2.08],[1.331,6.037]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.46,0.72],[4.65,6.79,0.65],[7.8,9.95,0.65],[10.96,13.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.46,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-19-amsterdam",
  name: "Paul Schuitemahof 19",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000565/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
