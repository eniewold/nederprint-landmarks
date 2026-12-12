// Peter Martensstraat 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064211",
  origin: [129266.98,484362.13],
  groundHeight: 44.766,
  groundSamplePoints: [[5.927,-2.579],[-3.76,7.802]],
  groundNapM: 1.776,
  parts: [
  {
    vertices: [
      [6.818,0.48,-0.55],
      [-0.799,-8.186,-0.55],
      [-5.243,-4.261,-0.55],
      [-1.547,-0.046,-0.55],
      [-5.674,3.578,-0.55],
      [-1.769,8.024,-0.55],
      [-0.799,-8.186,9.754],
      [6.818,0.48,9.811],
      [-5.674,3.578,9.733],
      [-1.547,-0.046,9.757],
      [-1.769,8.024,9.763],
      [-5.243,-4.261,9.729],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [8,4,3],
      [3,9,8],
      [8,5,4],
      [5,8,10],
      [5,10,0],
      [7,0,10],
      [11,3,2],
      [3,11,9],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.817,0.478],[-1.769,8.023]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.03,0.72],[4.22,6.15,0.65],[7.16,9.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.73,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-martensstraat-35-amsterdam",
  name: "Peter Martensstraat 35",
  description: "De gevel aan de waterzijde is circa 11,43 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000236/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
