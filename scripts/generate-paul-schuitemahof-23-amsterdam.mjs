// Paul Schuitemahof 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137999",
  origin: [128407.26,485628.54],
  groundHeight: 43.035,
  groundSamplePoints: [[4.463,5.08],[3.336,6.069],[5.59,4.091]],
  groundNapM: 0.045,
  parts: [
  {
    vertices: [
      [1.318,6.04,-0.55],
      [5.827,2.083,-0.55],
      [-1.32,-6.039,-0.55],
      [-5.837,-2.078,-0.55],
      [0.409,-4.074,-0.55],
      [-2.857,1.303,-0.55],
      [0.409,-4.074,13.263],
      [0.409,-4.074,10.314],
      [5.827,2.083,13.31],
      [-0.754,-0.149,13.286],
      [-0.754,-0.149,10.407],
      [-5.837,-2.078,10.616],
      [-1.32,-6.039,10.372],
      [1.318,6.04,13.33],
      [-2.857,1.303,10.517],
      [-2.857,1.303,13.293],
      [-1.414,-0.056,13.286],
      [-1.414,-0.056,10.438],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [12,3,2],
      [3,12,11],
      [4,7,2],
      [12,2,7],
      [0,13,8],
      [8,1,0],
      [14,0,5],
      [14,15,13],
      [0,14,13],
      [9,17,10],
      [17,9,16],
      [14,5,3],
      [3,11,14],
      [16,14,17],
      [14,16,15],
      [8,13,9],
      [9,6,8],
      [15,16,9],
      [15,9,13],
      [7,10,17],
      [11,12,7],
      [17,14,11],
      [11,7,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.827,2.087],[1.318,6.044]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.14,0.72],[4.33,6.42,0.65],[7.43,9.53,0.65],[10.54,12.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.27,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-23-amsterdam",
  name: "Paul Schuitemahof 23",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
