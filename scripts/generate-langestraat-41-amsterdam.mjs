// Langestraat 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167936",
  origin: [121248.33,487856.87],
  groundHeight: 43.702,
  groundSamplePoints: [[-3.395,2.178],[-2.603,3.58],[-4.187,0.775],[-4.309,2.694]],
  groundNapM: 0.712,
  parts: [
  {
    vertices: [
      [0.622,-4.267,-0.55],
      [-3.802,-1.307,-0.55],
      [-0.634,4.302,-0.55],
      [3.84,1.149,-0.55],
      [2.422,-1.237,-0.55],
      [-2.046,1.802,-0.55],
      [-2.046,1.802,14.766],
      [-3.802,-1.307,9.895],
      [-0.634,4.302,10.914],
      [3.84,1.149,11.026],
      [2.422,-1.237,14.754],
      [0.622,-4.267,9.939],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,10],
      [10,9,8],
      [11,10,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.635,4.318],[-3.804,-1.291]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.67,3.19,0.662],[4.4,6.03,0.58],[6.93,8.56,0.58],[9.46,11.09,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.45,
    sill: true,
    ledge: 3.56,
    top: {"center":3.22,"width":5.36,"peak":15.44,"eave":11.3,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-41-amsterdam",
  name: "Langestraat 41 (Amsterdam)",
  description: "Langestraat 41 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00990/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
