// Tweede Looiersdwarsstraat 2–4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174550",
  origin: [120425.31,486918.39],
  groundHeight: 43.397,
  groundSamplePoints: [[3.115,1.553],[2.174,3.473],[4.056,-0.368],[4.057,2.015]],
  groundNapM: 0.407,
  parts: [
  {
    vertices: [
      [-3.776,2.815,-0.55],
      [0.021,4.787,-0.55],
      [3.785,-2.895,-0.55],
      [-0.038,-4.777,-0.55],
      [-0.952,-2.919,-0.55],
      [2.695,-0.669,-0.55],
      [-3.776,2.815,15.536],
      [-0.952,-2.919,12.892],
      [-0.952,-2.919,15.629],
      [2.695,-0.669,12.92],
      [2.695,-0.669,15.628],
      [3.785,-2.895,12.946],
      [0.021,4.787,15.54],
      [-0.038,-4.777,12.914],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,2],
      [11,2,9],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [7,4,3],
      [3,13,7],
      [13,3,2],
      [2,11,13],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.785,-2.882],[0.02,4.799]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.633],[4.23,6.23,0.633],[7.24,9.24,0.633],[10.25,12.26,0.633]],
    depth: 0.41,
    arch: 0,
    crown: 12.9,
    sill: false,
    ledge: 3.56,
    top: {"center":4.28,"width":7.47,"peak":15.63,"eave":12.75,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.02,4.799],[-3.776,2.828]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.94,0.72],[4.13,6.05,0.65],[7.06,8.99,0.65],[10.0,11.93,0.65],[12.94,14.86,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-looiersdwarsstraat-24-amsterdam",
  name: "Tweede Looiersdwarsstraat 2–4 (Amsterdam)",
  description: "Tweede Looiersdwarsstraat 2–4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00209/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002589?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
