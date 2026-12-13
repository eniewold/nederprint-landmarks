// Utrechtsedwarsstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178554",
  origin: [121611.59,486010.45],
  groundHeight: 44.045,
  groundSamplePoints: [[-2.707,8.703],[-3.731,8.415],[-1.683,8.991],[-2.992,9.713]],
  groundNapM: 1.055,
  parts: [
  {
    vertices: [
      [-4.389,6.829,-0.55],
      [-0.306,8.027,-0.55],
      [4.044,-5.868,-0.55],
      [0.273,-7.747,-0.55],
      [-0.172,-6.358,-0.55],
      [2.78,-1.831,-0.55],
      [1.422,-4.388,10.115],
      [1.422,-4.388,3.358],
      [2.78,-1.831,3.346],
      [2.78,-1.831,10.078],
      [-4.389,6.829,9.934],
      [-0.172,-6.358,3.352],
      [-0.172,-6.358,10.143],
      [-0.306,8.027,9.922],
      [1.903,-4.35,3.371],
      [1.903,-4.35,10.115],
      [0.273,-7.747,3.392],
      [4.044,-5.868,3.462],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [8,9,7],
      [6,7,9],
      [11,0,4],
      [11,12,10],
      [0,11,10],
      [0,10,13],
      [13,1,0],
      [1,13,8],
      [8,5,1],
      [9,8,13],
      [15,11,14],
      [11,15,12],
      [11,4,3],
      [3,16,11],
      [16,3,2],
      [2,17,16],
      [7,6,14],
      [15,14,6],
      [5,8,2],
      [17,2,8],
      [13,10,9],
      [6,9,10],
      [12,15,6],
      [12,6,10],
      [11,16,14],
      [8,7,14],
      [17,14,16],
      [17,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.294,7.979],[-4.39,6.827]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.83,0.72],[4.57,6.43,0.58],[7.67,9.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.89,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-26-amsterdam",
  name: "Utrechtsedwarsstraat 26 (Amsterdam)",
  description: "Utrechtsedwarsstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01446/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
