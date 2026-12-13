// Utrechtsedwarsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177846",
  origin: [121575.26,486020.47],
  groundHeight: 43.792,
  groundSamplePoints: [[1.242,-4.387],[2.139,-4.123],[0.345,-4.65],[1.538,-5.394]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [2.654,-2.551,-0.55],
      [-0.933,-3.606,-0.55],
      [-2.616,2.946,-0.55],
      [0.985,3.385,-0.55],
      [2.025,-0.313,-0.55],
      [-1.498,-1.408,-0.55],
      [-1.96,0.39,-0.55],
      [1.641,1.051,-0.55],
      [-2.616,2.946,10.649],
      [-1.96,0.39,10.682],
      [-0.546,1.298,12.848],
      [-0.546,1.298,10.662],
      [-1.96,0.39,12.85],
      [0.985,3.385,10.624],
      [-0.933,-3.606,9.3],
      [2.654,-2.551,9.201],
      [1.641,1.051,12.838],
      [1.641,1.051,10.655],
      [2.025,-0.313,12.831],
      [-1.498,-1.408,12.841],
    ],
    faces: [
      [5,0,1],
      [7,6,3],
      [6,2,3],
      [0,5,4],
      [6,7,5],
      [4,5,7],
      [8,2,6],
      [6,9,8],
      [9,12,10],
      [10,11,9],
      [2,8,13],
      [13,3,2],
      [15,1,0],
      [1,15,14],
      [11,10,16],
      [16,17,11],
      [17,16,18],
      [4,7,17],
      [17,18,4],
      [3,13,7],
      [17,7,13],
      [14,5,1],
      [5,14,19],
      [4,18,15],
      [15,0,4],
      [9,6,5],
      [9,19,12],
      [19,9,5],
      [8,9,11],
      [17,13,11],
      [8,11,13],
      [14,18,19],
      [18,14,15],
      [16,10,18],
      [19,18,10],
      [12,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.933,-3.619],[2.655,-2.564]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.64,3.7,0.72],[4.39,6.28,0.58],[7.18,9.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.99,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-3-amsterdam",
  name: "Utrechtsedwarsstraat 3 (Amsterdam)",
  description: "Utrechtsedwarsstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01452/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
