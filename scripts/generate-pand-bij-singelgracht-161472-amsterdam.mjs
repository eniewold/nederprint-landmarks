// Pand bij Singelgracht (161472) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161472",
  origin: [120708.13,486066.25],
  groundHeight: 43.286,
  groundSamplePoints: [[3.523,6.454],[4.184,7.27],[4.592,5.589],[5.661,4.724]],
  groundNapM: 0.296,
  parts: [
  {
    vertices: [
      [1.605,6.265,-0.55],
      [5.881,2.805,-0.55],
      [-1.356,-6.133,-0.55],
      [-4.777,-3.362,-0.55],
      [-5.23,-3.922,-0.55],
      [-5.594,-3.626,-0.55],
      [-6.129,-4.286,-0.55],
      [-6.619,-3.889,-0.55],
      [-0.748,-5.382,-0.55],
      [-4.92,-1.792,-0.55],
      [-5.23,-3.922,4.598],
      [-4.777,-3.362,4.686],
      [-5.594,-3.626,4.591],
      [-6.619,-3.889,4.478],
      [-6.129,-4.286,4.487],
      [5.881,2.805,11.784],
      [1.605,6.265,11.766],
      [-4.92,-1.792,4.809],
      [-4.92,-1.792,11.671],
      [-0.748,-5.382,4.867],
      [-0.748,-5.382,11.688],
      [-1.356,-6.133,4.748],
    ],
    faces: [
      [9,1,8],
      [8,2,3],
      [3,4,5],
      [5,6,7],
      [1,9,0],
      [9,5,7],
      [9,8,3],
      [5,9,3],
      [3,11,10],
      [10,4,3],
      [12,5,4],
      [4,10,12],
      [13,7,6],
      [6,14,13],
      [5,12,14],
      [14,6,5],
      [0,16,1],
      [15,1,16],
      [17,0,9],
      [17,18,16],
      [0,17,16],
      [18,17,19],
      [19,20,18],
      [11,3,2],
      [2,21,11],
      [8,19,21],
      [21,2,8],
      [1,15,19],
      [19,8,1],
      [20,19,15],
      [13,9,7],
      [9,13,17],
      [16,18,15],
      [20,15,18],
      [21,19,11],
      [12,10,11],
      [13,14,12],
      [17,11,19],
      [13,12,17],
      [11,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.88,2.809],[1.605,6.27]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.27,0.72],[5.35,7.77,0.58],[8.67,11.09,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.73,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-161472-amsterdam",
  name: "Pand bij Singelgracht (161472)",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_00756/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
