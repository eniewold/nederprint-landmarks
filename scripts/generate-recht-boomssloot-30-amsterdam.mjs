// Recht Boomssloot 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182962",
  origin: [121986.3,487296.52],
  groundHeight: 44.735,
  groundSamplePoints: [[5.353,5.894],[6.3,5.048],[4.406,6.74],[6.053,6.677]],
  groundNapM: 1.745,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-5.004,-1.724,-0.55],
      [2.56,6.579,-0.55],
      [6.346,3.194,-0.55],
      [-1.289,-5.186,-0.55],
      [-1.946,-4.574,-0.55],
      [-3.603,-5.675,-0.55],
      [-5.02,-4.378,-0.55],
      [-4.21,-2.464,-0.55],
      [2.131,-1.432,-0.55],
      [-1.604,2.008,-0.55],
      [6.346,3.194,16.093],
      [2.56,6.579,16.277],
      [2.131,-1.432,17.184],
      [-1.604,2.008,17.354],
      [-5.02,-4.378,15.511],
      [-3.603,-5.675,15.448],
      [-5.004,-1.724,16.07],
      [-4.21,-2.464,16.032],
      [-1.946,-4.574,15.923],
      [-1.289,-5.186,15.892],
    ],
    faces: [
      [1,2,8],
      [8,3,4],
      [4,5,6],
      [7,0,9],
      [9,1,8],
      [7,4,6],
      [8,7,9],
      [7,8,4],
      [1,11,10],
      [10,2,1],
      [2,10,8],
      [12,8,10],
      [11,1,9],
      [9,13,11],
      [15,6,5],
      [6,15,14],
      [16,9,0],
      [9,16,13],
      [17,0,7],
      [0,17,16],
      [14,7,6],
      [7,14,17],
      [15,5,4],
      [4,18,15],
      [19,4,3],
      [4,19,18],
      [8,12,19],
      [19,3,8],
      [10,11,12],
      [13,12,11],
      [14,15,18],
      [13,16,17],
      [19,12,18],
      [17,14,18],
      [13,17,12],
      [17,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.347,3.195],[2.56,6.58]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.53,0.72],[4.61,6.67,0.58],[7.57,9.63,0.58],[10.53,12.59,0.58],[13.49,15.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.18,
    sill: true,
    ledge: 4.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-30-amsterdam",
  name: "Recht Boomssloot 30",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track25_Sphere_00035/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
