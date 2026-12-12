// Keizersgracht 400 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174951",
  origin: [120737.63,486901.86],
  groundHeight: 44.535,
  groundSamplePoints: [[6.452,-0.004],[6.394,-0.959],[6.51,0.95],[7.5,-0.068]],
  groundNapM: 1.545,
  parts: [
  {
    vertices: [
      [-4.91,2.649,-0.55],
      [5.223,2.003,-0.55],
      [4.99,-1.816,-0.55],
      [3.995,-2.678,-0.55],
      [-5.203,-1.93,-0.55],
      [5.08,-0.331,-0.55],
      [-5.05,0.457,-0.55],
      [5.223,2.003,10.492],
      [-4.91,2.649,10.617],
      [-5.05,0.457,14.269],
      [-5.203,-1.93,10.799],
      [5.08,-0.331,14.376],
      [3.995,-2.678,10.849],
      [4.99,-1.816,12.218],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [0,8,7],
      [7,1,0],
      [8,0,6],
      [6,9,8],
      [10,6,4],
      [6,10,9],
      [1,7,5],
      [11,5,7],
      [10,4,3],
      [3,12,10],
      [12,3,2],
      [2,13,12],
      [5,11,13],
      [13,2,5],
      [8,9,11],
      [11,7,8],
      [12,11,9],
      [9,10,12],
      [11,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.988,-1.831],[5.221,1.987]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,4.05,0.72],[5.13,7.62,0.58],[8.52,11.0,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.92,
    sill: true,
    ledge: 4.85,
    top: {"center":1.91,"width":2.75,"peak":16.41,"eave":11.77,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-400-amsterdam",
  name: "Keizersgracht 400",
  description: "De gevel aan de waterzijde is circa 3,83 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00784/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
