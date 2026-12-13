// Pand 12177322 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177322",
  origin: [120979.12,487952.45],
  groundHeight: 44.075,
  groundSamplePoints: [[-1.865,1.043],[-2.175,0.487],[-1.554,1.6],[-2.782,1.555]],
  groundNapM: 1.085,
  parts: [
  {
    vertices: [
      [0.058,-1.484,-0.55],
      [-1.308,-0.716,-0.55],
      [-0.066,1.509,-0.55],
      [1.308,0.737,-0.55],
      [-1.308,-0.716,2.86],
      [0.058,-1.484,2.831],
      [1.308,0.737,2.826],
      [-0.066,1.509,2.854],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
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
    line: [[-0.065,1.498],[-1.307,-0.727]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177322-amsterdam",
  name: "Pand 12177322 (Amsterdam)",
  description: "Pand 12177322 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
