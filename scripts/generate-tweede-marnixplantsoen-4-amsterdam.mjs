// Tweede Marnixplantsoen 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170723",
  origin: [120215.22,487555.91],
  groundHeight: 44.197,
  groundSamplePoints: [[-2.774,1.084],[-2.531,1.707],[-3.016,0.462],[-3.752,1.465]],
  groundNapM: 1.207,
  parts: [
  {
    vertices: [
      [-1.908,-0.694,-0.55],
      [-1.777,-0.36,-0.55],
      [-1.864,-0.321,-0.55],
      [-1.026,1.83,-0.55],
      [2.004,0.64,-0.55],
      [1.053,-1.829,-0.55],
      [1.053,-1.829,2.64],
      [2.004,0.64,2.705],
      [-1.026,1.83,2.722],
      [-1.864,-0.321,2.665],
      [-1.777,-0.36,2.664],
      [-1.908,-0.694,2.655],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.031,1.839],[-2.001,-0.651]],
    margin: 0.21,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-marnixplantsoen-4-amsterdam",
  name: "Tweede Marnixplantsoen 4",
  description: "De gevel aan de waterzijde is circa 2,67 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00083/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
