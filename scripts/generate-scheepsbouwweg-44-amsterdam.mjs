// Scheepsbouwweg 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254502",
  origin: [121821.82,490996.27],
  groundHeight: 42.983,
  groundSamplePoints: [[-5.053,3.191],[-6.065,3.471]],
  groundNapM: -0.007,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.283,-4.49,-0.55],
      [-5.135,-2.167,-0.55],
      [-3.29,4.519,-0.55],
      [5.13,2.21,-0.55],
      [3.283,-4.49,10.735],
      [5.13,2.21,10.694],
      [-3.29,4.519,10.687],
      [-5.135,-2.167,10.727],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.129,2.195],[-3.29,4.504]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.53,6.76,0.65],[7.77,10.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.65,
    sill: false,
    ledge: 3.86,
  },
  {
    line: [[-5.136,-2.183],[3.283,-4.506]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.35,0.65],[4.54,6.79,0.65],[7.8,10.05,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-44-amsterdam",
  name: "Scheepsbouwweg 44",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01391/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
