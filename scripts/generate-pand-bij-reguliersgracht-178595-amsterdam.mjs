// Pand bij Reguliersgracht (178595) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178595",
  origin: [121565.23,486167.2],
  groundHeight: 44.563,
  groundSamplePoints: [[-2.943,-0.779],[-3.236,0.328],[-2.649,-1.887],[-3.958,-1.048]],
  groundNapM: 1.573,
  parts: [
  {
    vertices: [
      [-1.051,-2.636,-0.55],
      [-2.226,1.793,-0.55],
      [0.925,2.724,-0.55],
      [2.29,-1.773,-0.55],
      [0.373,-2.268,-0.55],
      [-0.872,2.193,-0.55],
      [0.373,-2.268,4.278],
      [2.29,-1.773,2.401],
      [0.925,2.724,2.507],
      [-0.872,2.193,4.284],
      [-2.226,1.793,2.443],
      [-1.051,-2.636,2.359],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [5,2,4],
      [4,1,5],
      [7,4,3],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [11,1,0],
      [1,11,10],
      [11,0,4],
      [4,6,11],
      [1,10,5],
      [9,5,10],
      [2,8,7],
      [7,3,2],
      [6,10,11],
      [10,6,9],
      [9,6,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.225,1.781],[-1.051,-2.648]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-reguliersgracht-178595-amsterdam",
  name: "Pand bij Reguliersgracht (178595)",
  description: "De gevel aan de waterzijde is circa 4,58 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
