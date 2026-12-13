// Marnixstraat 293 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169798",
  origin: [120237.52,487503.89],
  groundHeight: 43.386,
  groundSamplePoints: [[-5.745,1.557],[-6.127,0.43],[-5.363,2.684],[-6.739,1.894]],
  groundNapM: 0.396,
  parts: [
  {
    vertices: [
      [-3.697,3.369,-0.55],
      [5.018,1.175,-0.55],
      [3.986,-3.384,-0.55],
      [-5.226,-1.141,-0.55],
      [-4.432,1.203,-0.55],
      [4.523,-1.012,-0.55],
      [-3.697,3.369,8.879],
      [-4.432,1.203,11.7],
      [-5.226,-1.141,8.729],
      [5.018,1.175,8.898],
      [4.523,-1.012,11.673],
      [3.986,-3.384,8.744],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.702,3.378],[-5.231,-1.131]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.516],[4.15,6.01,0.516],[7.02,8.88,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 9.52,
    sill: false,
    ledge: 3.48,
    top: {"center":2.38,"width":3.68,"peak":11.91,"eave":9.37,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.231,-1.131],[3.981,-3.374]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.9,0.672],[4.09,5.89,0.65],[6.9,8.7,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-293-amsterdam",
  name: "Marnixstraat 293 (Amsterdam)",
  description: "Marnixstraat 293 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00164/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
