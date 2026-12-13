// Pand 12178071 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178071",
  origin: [121798.39,487678.25],
  groundHeight: 44.357,
  groundSamplePoints: [[-1.806,-3.042],[-1.118,-3.425],[-2.493,-2.66],[-2.316,-3.96]],
  groundNapM: 1.367,
  parts: [
  {
    vertices: [
      [-0.321,2.644,-0.55],
      [2.569,1.017,-0.55],
      [0.226,-2.625,-0.55],
      [-2.524,-1.095,-0.55],
      [-0.095,2.516,-0.55],
      [-2.071,-1.348,-0.55],
      [-0.943,-1.975,-0.55],
      [1.358,1.699,-0.55],
      [-0.095,2.516,15.02],
      [-0.095,2.516,3.408],
      [-2.071,-1.348,3.501],
      [-2.071,-1.348,15.483],
      [-0.943,-1.975,17.017],
      [-2.524,-1.095,3.254],
      [0.226,-2.625,15.295],
      [2.569,1.017,15.21],
      [-0.321,2.644,3.285],
      [1.358,1.699,17.002],
    ],
    faces: [
      [4,5,3],
      [3,0,4],
      [2,7,1],
      [7,2,6],
      [5,4,6],
      [7,6,4],
      [8,9,10],
      [10,11,8],
      [10,5,6],
      [10,12,11],
      [12,10,6],
      [13,3,5],
      [5,10,13],
      [1,15,2],
      [14,2,15],
      [13,0,3],
      [0,13,16],
      [9,8,17],
      [7,4,9],
      [9,17,7],
      [7,17,15],
      [15,1,7],
      [0,16,4],
      [9,4,16],
      [14,6,2],
      [6,14,12],
      [13,10,9],
      [9,16,13],
      [11,17,8],
      [17,11,12],
      [14,15,12],
      [17,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.525,-1.098],[0.225,-2.627]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.42,0.72],[4.5,6.48,0.58],[7.38,9.35,0.58],[10.25,12.22,0.58],[13.12,15.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178071-amsterdam",
  name: "Pand 12178071 (Amsterdam)",
  description: "Pand 12178071 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
