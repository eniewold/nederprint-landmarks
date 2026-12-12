// Nassaukade 360 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156430",
  origin: [120273.55,486598.82],
  groundHeight: 43.882,
  groundSamplePoints: [[7.108,3.916],[6.11,5.131],[8.105,2.702],[7.919,4.583]],
  groundNapM: 0.892,
  parts: [
  {
    vertices: [
      [4.071,5.486,-0.55],
      [8.061,0.628,-0.55],
      [-4.95,-5.665,-0.55],
      [-7.46,-0.355,-0.55],
      [-3.927,1.436,-0.55],
      [-1.44,-3.966,-0.55],
      [4.071,5.486,17.643],
      [-3.927,1.436,14.92],
      [-3.927,1.436,17.25],
      [-1.44,-3.966,14.77],
      [-1.44,-3.966,17.201],
      [-7.46,-0.355,14.648],
      [8.061,0.628,17.662],
      [-4.95,-5.665,14.503],
    ],
    faces: [
      [5,0,1],
      [5,2,3],
      [0,5,4],
      [4,5,3],
      [7,8,6],
      [0,4,7],
      [7,6,0],
      [10,7,9],
      [7,10,8],
      [3,11,4],
      [7,4,11],
      [0,6,1],
      [12,1,6],
      [13,3,2],
      [3,13,11],
      [13,2,5],
      [5,9,13],
      [9,5,1],
      [9,12,10],
      [12,9,1],
      [7,11,9],
      [13,9,11],
      [6,8,10],
      [10,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.06,0.63],[4.069,5.489]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.29,0.58],[8.19,10.51,0.58],[11.41,13.73,0.58],[14.63,16.96,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.6,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-360-amsterdam",
  name: "Nassaukade 360",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00618/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
