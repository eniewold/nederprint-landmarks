// Paul Schuitemahof 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141702",
  origin: [128473.79,485570.12],
  groundHeight: 43.113,
  groundSamplePoints: [[5.046,-0.845],[-1.484,4.897]],
  groundNapM: 0.123,
  parts: [
  {
    vertices: [
      [1.314,6.029,-0.55],
      [5.814,2.071,-0.55],
      [-1.312,-6.044,-0.55],
      [-5.824,-2.083,-0.55],
      [-0.302,-4.893,-0.55],
      [-5.256,-1.437,-0.55],
      [-3.754,0.27,-0.55],
      [2.281,-1.952,-0.55],
      [2.281,-1.952,13.239],
      [2.281,-1.952,10.252],
      [5.814,2.071,13.223],
      [-0.302,-4.893,10.266],
      [-5.256,-1.437,10.622],
      [-5.256,-1.437,10.291],
      [-5.824,-2.083,10.846],
      [1.314,6.029,13.214],
      [-3.754,0.27,10.283],
      [-3.754,0.27,13.237],
      [-1.312,-6.044,10.996],
      [-0.302,-4.893,10.597],
    ],
    faces: [
      [5,2,3],
      [4,5,6],
      [7,0,1],
      [6,7,4],
      [2,5,4],
      [0,7,6],
      [1,10,9],
      [9,7,1],
      [8,9,10],
      [7,9,4],
      [11,4,9],
      [13,5,3],
      [13,14,12],
      [14,13,3],
      [16,0,6],
      [16,17,15],
      [0,16,15],
      [8,16,9],
      [16,8,17],
      [0,15,1],
      [10,1,15],
      [14,3,2],
      [2,18,14],
      [13,12,19],
      [19,11,13],
      [11,19,18],
      [2,4,11],
      [11,18,2],
      [16,6,5],
      [5,13,16],
      [17,8,15],
      [10,15,8],
      [12,14,18],
      [18,19,12],
      [11,9,16],
      [16,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.813,2.075],[1.314,6.033]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.39,0.72],[4.58,6.65,0.65],[7.66,9.74,0.65],[10.75,12.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.18,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-41-amsterdam",
  name: "Paul Schuitemahof 41",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000575/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
