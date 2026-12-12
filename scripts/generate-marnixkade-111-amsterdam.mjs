// Marnixkade 111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169805",
  origin: [120219.77,487587.74],
  groundHeight: 43.576,
  groundSamplePoints: [[-6.218,2.389],[-6.586,1.435],[-5.85,3.343],[-7.198,2.767]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-4.219,3.803,-0.55],
      [5.691,-0.013,-0.55],
      [4.221,-3.832,-0.55],
      [-5.69,-0.014,-0.55],
      [-0.132,2.229,-0.55],
      [-1.601,-1.589,-0.55],
      [-0.132,2.229,17.622],
      [-4.219,3.803,13.953],
      [5.691,-0.013,12.501],
      [-5.69,-0.014,13.975],
      [-1.601,-1.589,17.646],
      [4.221,-3.832,12.526],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [7,0,3],
      [3,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.223,3.812],[-5.694,-0.005]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,7.33,0.58],[8.23,10.52,0.58],[11.42,13.72,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.36,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-111-amsterdam",
  name: "Marnixkade 111",
  description: "De gevel aan de waterzijde is circa 4,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00077/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
