// Utrechtsedwarsstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177841",
  origin: [121607.55,486009.24],
  groundHeight: 44.005,
  groundSamplePoints: [[-2.771,8.734],[-3.792,8.435],[-1.751,9.033],[-3.067,9.742]],
  groundNapM: 1.015,
  parts: [
  {
    vertices: [
      [4.085,-5.827,-0.55],
      [0.076,-7.159,-0.55],
      [-4.432,6.841,-0.55],
      [-0.349,8.039,-0.55],
      [-1.132,-3.409,-0.55],
      [3.644,-4.448,-0.55],
      [-1.132,-3.409,10.113],
      [-1.132,-3.409,3.352],
      [3.644,-4.448,3.347],
      [3.644,-4.448,10.155],
      [-0.349,8.039,9.975],
      [-4.432,6.841,9.965],
      [4.085,-5.827,3.32],
      [0.076,-7.159,3.279],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,5,3],
      [9,8,10],
      [7,2,4],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [5,8,12],
      [12,0,5],
      [13,4,1],
      [4,13,7],
      [13,1,0],
      [0,12,13],
      [6,9,10],
      [10,11,6],
      [8,7,13],
      [13,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.35,8.037],[-4.433,6.84]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.85,0.72],[4.67,6.55,0.58],[7.7,9.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.93,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-24-amsterdam",
  name: "Utrechtsedwarsstraat 24 (Amsterdam)",
  description: "Utrechtsedwarsstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01447/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
