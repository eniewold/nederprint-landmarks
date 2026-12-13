// Oude Hoogstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171212",
  origin: [121647.72,487171.47],
  groundHeight: 44.377,
  groundSamplePoints: [[-2.394,-5.019],[-1.426,-5.439],[-3.361,-4.599],[-2.812,-5.982]],
  groundNapM: 1.387,
  parts: [
  {
    vertices: [
      [-0.043,4.673,-0.55],
      [3.764,2.866,-0.55],
      [0.08,-4.621,-0.55],
      [-3.79,-2.941,-0.55],
      [-2.024,0.648,-0.55],
      [2.051,-0.617,-0.55],
      [-0.043,4.673,12.575],
      [-2.024,0.648,11.989],
      [-2.024,0.648,12.505],
      [2.051,-0.617,11.975],
      [2.051,-0.617,12.546],
      [-3.79,-2.941,11.969],
      [3.764,2.866,12.607],
      [0.08,-4.621,11.953],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [13,3,2],
      [3,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.791,-2.941],[0.079,-4.621]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.89,0.58],[8.79,11.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.92,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-hoogstraat-9-amsterdam",
  name: "Oude Hoogstraat 9 (Amsterdam)",
  description: "Oude Hoogstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02980/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004760?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
