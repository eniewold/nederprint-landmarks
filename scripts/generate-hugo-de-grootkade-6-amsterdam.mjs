// Hugo de Grootkade 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166649",
  origin: [120081.03,487416.14],
  groundHeight: 44.149,
  groundSamplePoints: [[2.301,-7.135],[1.169,-7.501],[3.434,-6.769],[2.625,-8.134]],
  groundNapM: 1.159,
  parts: [
  {
    vertices: [
      [-4.146,5.108,-0.55],
      [0.385,6.567,-0.55],
      [4.148,-5.13,-0.55],
      [-0.382,-6.596,-0.55],
      [-0.726,-5.53,-0.55],
      [3.438,-2.927,-0.55],
      [2.126,-5.785,-0.55],
      [1.563,-5.966,-0.55],
      [-4.146,5.108,16.5],
      [-0.726,-5.53,15.078],
      [-0.726,-5.53,16.251],
      [1.563,-5.966,14.383],
      [1.563,-5.966,16.212],
      [0.385,6.567,16.466],
      [3.438,-2.927,16.244],
      [3.438,-2.927,15.857],
      [4.148,-5.13,14.398],
      [2.126,-5.785,16.208],
      [2.126,-5.785,14.386],
      [-0.382,-6.596,14.372],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [7,3,4],
      [0,5,4],
      [5,6,7],
      [7,4,5],
      [9,0,4],
      [9,10,8],
      [0,9,8],
      [12,9,11],
      [9,12,10],
      [0,8,13],
      [13,1,0],
      [1,13,15],
      [15,5,1],
      [14,15,13],
      [5,15,16],
      [16,2,5],
      [15,14,17],
      [17,18,15],
      [18,6,2],
      [2,16,18],
      [19,4,3],
      [4,19,9],
      [11,7,6],
      [11,17,12],
      [18,11,6],
      [17,11,18],
      [19,3,7],
      [7,11,19],
      [16,15,18],
      [8,10,14],
      [14,13,8],
      [12,17,14],
      [12,14,10],
      [11,9,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.379,-6.583],[4.151,-5.118]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.34,0.72],[5.15,7.51,0.58],[8.15,10.51,0.58],[11.39,13.76,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.68,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-6-amsterdam",
  name: "Hugo de Grootkade 6",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02545/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
