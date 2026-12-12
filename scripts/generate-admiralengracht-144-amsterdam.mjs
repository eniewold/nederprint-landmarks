// Admiralengracht 144 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087248",
  origin: [118927.06,486990.38],
  groundHeight: 43.573,
  groundSamplePoints: [[-6.292,-1.132],[-6.007,-2.732],[-6.577,0.468],[-7.326,-1.317]],
  groundNapM: 0.583,
  parts: [
  {
    vertices: [
      [-5.534,2.297,-0.55],
      [4.391,4.092,-0.55],
      [5.547,-2.302,-0.55],
      [-4.392,-4.103,-0.55],
      [-0.135,3.274,-0.55],
      [1.331,-3.067,-0.55],
      [-0.135,3.274,14.607],
      [-0.135,3.274,12.4],
      [-5.534,2.297,14.671],
      [4.391,4.092,12.313],
      [-4.392,-4.103,14.673],
      [1.331,-3.067,12.438],
      [1.331,-3.067,14.606],
      [5.547,-2.302,12.356],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,8,7],
      [7,4,0],
      [6,7,8],
      [4,7,9],
      [9,1,4],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [7,6,11],
      [12,11,6],
      [1,9,2],
      [13,2,9],
      [8,0,3],
      [3,10,8],
      [13,5,2],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.534,2.305],[-4.392,-4.095]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.7,0.65],[6.71,8.47,0.65],[9.48,11.23,0.65],[12.24,13.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.63,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-144-amsterdam",
  name: "Admiralengracht 144",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01231/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
