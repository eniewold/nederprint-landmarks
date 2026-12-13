// Lange Leidsedwarsstraat 149 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177133",
  origin: [120932.84,486171.67],
  groundHeight: 43.736,
  groundSamplePoints: [[-3.156,-2.707],[-4.333,-1.407],[-1.979,-4.007],[-3.935,-3.412]],
  groundNapM: 0.746,
  parts: [
  {
    vertices: [
      [-4.145,0.492,-0.55],
      [-4.465,0.834,-0.55],
      [-0.899,4.137,-0.55],
      [4.781,-0.158,-0.55],
      [0.199,-4.408,-0.55],
      [-4.193,0.443,-0.55],
      [-3.715,1.53,-0.55],
      [1.017,-3.648,-0.55],
      [4.781,-0.158,12.58],
      [-0.899,4.137,12.574],
      [1.017,-3.648,12.457],
      [-3.715,1.53,12.482],
      [-4.193,0.443,9.438],
      [0.199,-4.408,9.331],
      [-4.465,0.834,9.618],
      [-4.145,0.492,9.629],
    ],
    faces: [
      [7,6,2],
      [2,3,7],
      [0,4,5],
      [6,0,1],
      [4,0,7],
      [6,7,0],
      [2,9,3],
      [8,3,9],
      [10,7,3],
      [3,8,10],
      [6,11,2],
      [9,2,11],
      [13,5,4],
      [5,13,12],
      [14,1,0],
      [0,15,14],
      [12,0,5],
      [0,12,15],
      [13,4,7],
      [7,10,13],
      [1,14,6],
      [11,6,14],
      [8,9,10],
      [11,10,9],
      [11,14,15],
      [15,12,13],
      [15,10,11],
      [10,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.51,0.799],[0.199,-4.401]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.65,0.694],[4.73,6.86,0.58],[7.76,9.89,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.81,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-149-amsterdam",
  name: "Lange Leidsedwarsstraat 149 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 149 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01294/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
