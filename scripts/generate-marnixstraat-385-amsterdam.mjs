// Marnixstraat 385 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169867",
  origin: [120470.12,486543.7],
  groundHeight: 44.934,
  groundSamplePoints: [[-8.327,-3.079],[-7.908,-4.644],[-8.746,-1.514],[-9.341,-3.351]],
  groundNapM: 1.944,
  parts: [
  {
    vertices: [
      [-7.86,0.397,-0.55],
      [5.674,5.853,-0.55],
      [8.174,-0.348,-0.55],
      [-6.185,-5.864,-0.55],
      [6.608,-0.949,-0.55],
      [4.046,5.196,-0.55],
      [4.046,5.196,17.524],
      [-7.86,0.397,17.25],
      [5.674,5.853,13.683],
      [8.174,-0.348,13.889],
      [-6.185,-5.864,17.262],
      [6.608,-0.949,17.555],
    ],
    faces: [
      [4,3,0],
      [4,1,2],
      [5,4,0],
      [1,4,5],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.861,0.4],[-6.185,-5.86]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.8,0.664],[4.88,7.13,0.58],[8.03,10.28,0.58],[11.18,13.43,0.58],[14.33,16.58,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 17.22,
    sill: true,
    ledge: 4.32,
    top: {"center":3.24,"width":5.4,"peak":19.61,"eave":17.07,"form":"tuit","depth":0.17},
  },
  {
    line: [[8.173,-0.344],[5.674,5.856]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.1,0.514],[5.18,7.58,0.514],[8.48,10.89,0.514],[11.79,14.2,0.514]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-385-amsterdam",
  name: "Marnixstraat 385 (Amsterdam)",
  description: "Marnixstraat 385 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00210/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
