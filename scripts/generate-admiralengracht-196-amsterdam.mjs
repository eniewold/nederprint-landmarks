// Admiralengracht 196 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104714",
  origin: [118876.89,487271.8],
  groundHeight: 43.468,
  groundSamplePoints: [[-6.497,-1.171],[-6.766,0.33],[-6.227,-2.672],[-7.53,-1.356]],
  groundNapM: 0.478,
  parts: [
  {
    vertices: [
      [-5.706,2.062,-0.55],
      [4.629,3.918,-0.55],
      [5.707,-2.084,-0.55],
      [-4.628,-3.942,-0.55],
      [4.629,3.918,14.894],
      [-5.706,2.062,14.945],
      [5.707,-2.084,14.917],
      [-4.628,-3.942,14.969],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.707,2.07],[-4.629,-3.934]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.82,0.72],[5.01,7.52,0.65],[8.53,11.03,0.65],[12.04,14.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.91,
    sill: false,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-196-amsterdam",
  name: "Admiralengracht 196",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00095/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
