// Osdorpplein 356 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012111347",
  origin: [115245.91,485914.45],
  groundHeight: 42.258,
  groundSamplePoints: [[-1.981,3.595],[-3.787,2.389],[-0.174,4.802],[-2.564,4.469]],
  groundNapM: -0.732,
  parts: [
  {
    vertices: [
      [2.929,-4.598,-0.55],
      [-4.786,-0.599,-0.55],
      [-4.843,0.065,-0.55],
      [2.381,4.894,-0.55],
      [-4.786,-0.599,3.202],
      [2.929,-4.598,3.281],
      [2.381,4.894,2.981],
      [-4.843,0.065,3.181],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.382,4.887],[-4.843,0.059]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "osdorpplein-356-amsterdam",
  name: "Osdorpplein 356",
  description: "De gevel aan de waterzijde is circa 8,69 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00340/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
