// Pand 12180407 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180407",
  origin: [121470.04,486663.83],
  groundHeight: 43.897,
  groundSamplePoints: [[3.268,-0.881],[2.938,-2.104],[3.598,0.343],[4.282,-1.154]],
  groundNapM: 0.907,
  parts: [
  {
    vertices: [
      [1.305,-2.972,-0.55],
      [-2.616,-1.913,-0.55],
      [-1.294,2.981,-0.55],
      [2.626,1.923,-0.55],
      [0.151,2.591,-0.55],
      [-1.001,-2.349,-0.55],
      [0.151,2.591,3.374],
      [-1.294,2.981,2.928],
      [2.626,1.923,13.86],
      [0.151,2.591,13.857],
      [-2.616,-1.913,2.879],
      [-1.001,-2.349,3.378],
      [-1.001,-2.349,13.824],
      [1.305,-2.972,13.827],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [6,9,8],
      [3,4,6],
      [6,8,3],
      [10,1,5],
      [5,11,10],
      [12,6,11],
      [6,12,9],
      [3,8,13],
      [13,0,3],
      [10,2,1],
      [2,10,7],
      [11,5,0],
      [11,13,12],
      [13,11,0],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.304,-2.976],[2.625,1.918]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.78,0.551],[4.86,7.02,0.551],[7.92,10.09,0.551],[10.99,13.15,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180407-amsterdam",
  name: "Pand 12180407 (Amsterdam)",
  description: "Pand 12180407 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
