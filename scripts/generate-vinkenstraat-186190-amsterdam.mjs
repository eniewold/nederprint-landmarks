// Vinkenstraat 186–190 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171349",
  origin: [120752.0,488566.08],
  groundHeight: 44.093,
  groundSamplePoints: [[-3.257,-3.584],[-2.181,-4.525],[-4.332,-2.642],[-3.948,-4.374]],
  groundNapM: 1.103,
  parts: [
  {
    vertices: [
      [-0.216,-4.446,-0.55],
      [-4.518,-0.682,-0.55],
      [-0.383,3.661,-0.55],
      [-0.322,3.556,-0.55],
      [0.594,4.361,-0.55],
      [4.406,0.764,-0.55],
      [1.196,-2.855,-0.55],
      [-3.091,0.818,-0.55],
      [-0.216,-4.446,9.764],
      [1.196,-2.855,13.217],
      [0.594,4.361,13.074],
      [-0.322,3.556,13.086],
      [4.406,0.764,13.162],
      [-0.383,3.661,13.083],
      [-3.091,0.818,13.126],
      [-4.518,-0.682,9.768],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [6,9,8],
      [8,0,6],
      [3,11,10],
      [10,4,3],
      [4,10,5],
      [12,5,10],
      [5,12,6],
      [9,6,12],
      [2,13,3],
      [11,3,13],
      [13,2,7],
      [7,14,13],
      [15,7,1],
      [7,15,14],
      [8,1,0],
      [1,8,15],
      [12,10,11],
      [14,9,11],
      [11,13,14],
      [12,11,9],
      [14,8,9],
      [8,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.519,-0.685],[-0.216,-4.45]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.6,3.38,0.611],[4.28,6.5,0.611],[7.45,9.66,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 10.58,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-186190-amsterdam",
  name: "Vinkenstraat 186–190 (Amsterdam)",
  description: "Vinkenstraat 186–190 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00420/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
