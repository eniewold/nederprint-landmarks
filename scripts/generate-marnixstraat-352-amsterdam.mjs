// Marnixstraat 352 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174447",
  origin: [120419.45,486612.32],
  groundHeight: 44.304,
  groundSamplePoints: [[8.05,3.524],[7.523,5.172],[8.577,1.876],[9.05,3.844]],
  groundNapM: 1.314,
  parts: [
  {
    vertices: [
      [-6.859,-3.15,-0.55],
      [-7.94,-0.041,-0.55],
      [5.711,6.406,-0.55],
      [7.818,-0.187,-0.55],
      [-5.761,-6.314,-0.55],
      [-5.946,-5.779,-0.55],
      [-6.77,-3.109,-0.55],
      [6.747,3.164,-0.55],
      [-7.94,-0.041,16.654],
      [-6.859,-3.15,20.493],
      [-6.77,-3.109,20.493],
      [5.711,6.406,16.426],
      [6.747,3.164,20.385],
      [-5.761,-6.314,16.685],
      [7.818,-0.187,16.397],
      [-5.946,-5.779,17.329],
    ],
    faces: [
      [3,6,7],
      [6,0,1],
      [1,2,7],
      [5,3,4],
      [6,1,7],
      [6,3,5],
      [8,1,0],
      [0,9,8],
      [9,0,6],
      [6,10,9],
      [1,8,11],
      [11,2,1],
      [2,11,7],
      [12,7,11],
      [14,4,3],
      [4,14,13],
      [15,6,5],
      [6,15,10],
      [7,12,14],
      [14,3,7],
      [13,5,4],
      [5,13,15],
      [8,9,10],
      [12,11,10],
      [8,10,11],
      [12,13,14],
      [15,12,10],
      [13,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.818,-0.183],[5.71,6.409]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.75,0.533],[4.83,7.04,0.533],[7.94,10.16,0.533],[11.06,13.27,0.533],[14.17,16.39,0.533]],
    depth: 0.41,
    arch: 0.35,
    crown: 17.03,
    sill: true,
    ledge: 4.27,
    top: {"center":3.46,"width":5.84,"peak":21.19,"eave":16.88,"form":"tuit","depth":0.17},
  },
  {
    line: [[-7.94,-0.037],[-5.761,-6.31]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.81,0.51],[4.89,7.15,0.51],[8.05,10.31,0.51],[11.21,13.47,0.51],[14.37,16.63,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-352-amsterdam",
  name: "Marnixstraat 352 (Amsterdam)",
  description: "Marnixstraat 352 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00362/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
