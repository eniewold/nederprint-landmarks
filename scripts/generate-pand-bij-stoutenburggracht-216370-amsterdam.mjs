// Pand bij Stoutenburggracht (216370) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012216370",
  origin: [128274.05,478607.98],
  groundHeight: 42.006,
  groundSamplePoints: [[-0.001,-3.171],[-1.732,-3.183],[1.73,-3.158],[0.007,-4.221]],
  groundNapM: -0.984,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.453,-1.808,-0.55],
      [-3.473,-1.857,-0.55],
      [-3.453,1.774,-0.55],
      [3.471,1.825,-0.55],
      [-3.463,0.022,-0.55],
      [3.461,-0.097,-0.55],
      [3.461,-0.097,2.674],
      [3.471,1.825,2.291],
      [-3.453,1.774,2.552],
      [-3.463,0.022,2.901],
      [-3.473,-1.857,2.113],
      [3.453,-1.808,1.355],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [3,7,5],
      [6,5,7],
      [8,2,4],
      [4,9,8],
      [11,1,0],
      [1,11,10],
      [10,4,1],
      [4,10,9],
      [5,6,11],
      [11,0,5],
      [2,8,7],
      [7,3,2],
      [9,10,6],
      [11,6,10],
      [9,6,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.455,1.384],[-3.471,-1.467]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-stoutenburggracht-216370-amsterdam",
  name: "Pand bij Stoutenburggracht (216370)",
  description: "De gevel aan de waterzijde is circa 2,85 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00301/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
