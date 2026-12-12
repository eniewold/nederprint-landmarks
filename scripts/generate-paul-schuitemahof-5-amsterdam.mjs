// Paul Schuitemahof 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136411",
  origin: [128361.68,485668.54],
  groundHeight: 43.097,
  groundSamplePoints: [[-1.495,4.895],[5.046,-0.835]],
  groundNapM: 0.107,
  parts: [
  {
    vertices: [
      [-1.309,-6.056,-0.55],
      [-5.805,-2.108,-0.55],
      [1.299,6.042,-0.55],
      [5.811,2.084,-0.55],
      [0.761,-3.689,-0.55],
      [-3.964,0.004,-0.55],
      [5.811,2.084,13.321],
      [1.299,6.042,13.291],
      [-3.964,0.004,10.316],
      [-3.964,0.004,13.255],
      [-0.762,-0.254,10.284],
      [-0.762,-0.254,13.277],
      [0.761,-3.689,10.268],
      [0.761,-3.689,13.287],
      [-5.805,-2.108,10.334],
      [-1.309,-6.056,10.288],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [8,11,9],
      [13,10,12],
      [10,13,11],
      [3,6,12],
      [12,4,3],
      [13,12,6],
      [8,5,1],
      [1,14,8],
      [15,1,0],
      [1,15,14],
      [4,12,0],
      [15,0,12],
      [7,9,11],
      [13,6,11],
      [7,11,6],
      [8,14,15],
      [12,10,15],
      [8,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.81,2.089],[1.299,6.046]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.41,0.72],[4.6,6.69,0.65],[7.7,9.79,0.65],[10.8,12.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.26,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-5-amsterdam",
  name: "Paul Schuitemahof 5",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000560/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
