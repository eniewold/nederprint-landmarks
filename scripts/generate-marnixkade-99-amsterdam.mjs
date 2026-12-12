// Marnixkade 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174101",
  origin: [120266.87,487706.94],
  groundHeight: 43.65,
  groundSamplePoints: [[-6.38,2.544],[-6.943,1.116],[-5.817,3.971],[-7.357,2.929]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [4.001,-4.917,-0.55],
      [-6.245,-0.818,-0.55],
      [-3.993,4.893,-0.55],
      [6.255,0.792,-0.55],
      [-5.961,-0.095,-0.55],
      [-4.481,3.656,-0.55],
      [5.172,-1.95,-0.55],
      [5.172,-1.95,16.953],
      [6.255,0.792,13.542],
      [-3.993,4.893,13.367],
      [-4.481,3.656,13.876],
      [-4.481,3.656,14.906],
      [-3.374,2.586,15.602],
      [-5.961,-0.095,14.082],
      [-5.961,-0.095,13.762],
      [-6.245,-0.818,13.154],
      [4.001,-4.917,13.141],
      [-4.957,0.159,14.808],
      [-2.776,1.164,16.889],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [6,4,5],
      [5,3,6],
      [0,4,6],
      [3,8,6],
      [7,6,8],
      [2,9,3],
      [8,3,9],
      [9,2,5],
      [10,11,9],
      [9,5,10],
      [11,10,12],
      [15,4,1],
      [14,15,13],
      [4,15,14],
      [16,1,0],
      [1,16,15],
      [6,7,16],
      [16,0,6],
      [14,5,4],
      [5,14,10],
      [13,17,14],
      [17,12,10],
      [10,14,17],
      [12,17,18],
      [17,13,15],
      [18,16,7],
      [16,18,17],
      [16,17,15],
      [9,11,12],
      [7,8,12],
      [12,18,7],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.998,4.904],[-6.25,-0.807]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.82,0.72],[4.9,7.09,0.58],[7.99,10.19,0.58],[11.09,13.28,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.92,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-99-amsterdam",
  name: "Marnixkade 99",
  description: "De gevel aan de waterzijde is circa 6,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00051/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
