// Recht Boomssloot 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171486",
  origin: [121927.66,487353.61],
  groundHeight: 44.727,
  groundSamplePoints: [[3.753,4.34],[4.565,3.601],[2.941,5.079],[4.459,5.117]],
  groundNapM: 1.737,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.219,4.819,-0.55],
      [4.468,1.863,-0.55],
      [-1.786,-5.12,-0.55],
      [-3.768,-3.345,-0.55],
      [-2.567,-2.006,-0.55],
      [-3.857,-0.849,-0.55],
      [-0.59,-3.786,-0.55],
      [2.854,3.332,-0.55],
      [-1.786,-5.12,12.97],
      [-0.59,-3.786,12.795],
      [-0.59,-3.786,13.039],
      [-2.298,-2.263,17.046],
      [-2.298,-2.263,13.019],
      [-0.688,-3.699,13.038],
      [1.219,4.819,12.818],
      [-3.857,-0.849,12.999],
      [-2.567,-2.006,13.016],
      [-2.567,-2.006,16.329],
      [-3.768,-3.345,12.947],
      [4.468,1.863,13.014],
      [2.854,3.332,17.068],
    ],
    faces: [
      [6,2,3],
      [4,5,0],
      [6,7,1],
      [4,6,3],
      [7,4,0],
      [7,6,4],
      [9,10,8],
      [2,6,9],
      [9,8,2],
      [11,12,13],
      [9,13,10],
      [14,0,5],
      [5,15,14],
      [15,5,4],
      [16,17,15],
      [15,4,16],
      [18,3,2],
      [2,8,18],
      [18,4,3],
      [4,18,16],
      [1,19,9],
      [9,6,1],
      [7,20,19],
      [19,1,7],
      [17,16,12],
      [12,11,17],
      [0,14,7],
      [20,7,14],
      [8,10,13],
      [16,18,12],
      [8,13,12],
      [8,12,18],
      [9,19,13],
      [11,13,19],
      [20,11,19],
      [20,14,15],
      [17,11,20],
      [20,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.469,1.864],[1.22,4.819]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.82,0.72],[4.9,7.1,0.58],[8.0,10.2,0.58],[11.1,13.29,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.93,
    sill: true,
    ledge: 4.34,
    top: {"center":2.2,"width":3.31,"peak":17.05,"eave":13.78,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-8-amsterdam",
  name: "Recht Boomssloot 8",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track25_Sphere_00019/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
