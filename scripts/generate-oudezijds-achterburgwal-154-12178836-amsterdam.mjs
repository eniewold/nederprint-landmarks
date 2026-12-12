// Oudezijds Achterburgwal 154 · pand 178836 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178836",
  origin: [121611.7,487187.09],
  groundHeight: 44.988,
  groundSamplePoints: [[-1.236,-2.015],[-2.103,-1.484],[-0.37,-2.547],[-1.785,-2.91]],
  groundNapM: 1.998,
  parts: [
  {
    vertices: [
      [2.264,-0.2,-0.55],
      [1.203,-1.928,-0.55],
      [-2.264,0.199,-0.55],
      [-1.203,1.927,-0.55],
      [2.264,-0.2,2.74],
      [-1.203,1.927,2.769],
      [-2.264,0.199,2.696],
      [1.203,-1.928,2.667],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,4],
      [4,0,3],
      [6,3,2],
      [3,6,5],
      [7,2,1],
      [2,7,6],
      [0,4,7],
      [7,1,0],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.264,0.199],[1.203,-1.928]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.263,-0.199],[-1.204,1.928]],
    margin: 0.33,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.06,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-154-12178836-amsterdam",
  name: "Oudezijds Achterburgwal 154 · pand 178836",
  description: "De gevel aan de waterzijde is circa 4,07 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02988/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
