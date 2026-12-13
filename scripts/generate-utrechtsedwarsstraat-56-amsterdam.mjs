// Utrechtsedwarsstraat 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178444",
  origin: [121699.82,486037.37],
  groundHeight: 44.449,
  groundSamplePoints: [[-2.436,8.204],[-3.449,7.91],[-1.422,8.499],[-2.729,9.213]],
  groundNapM: 1.459,
  parts: [
  {
    vertices: [
      [4.228,-6.024,-0.55],
      [-0.23,-7.339,-0.55],
      [-4.085,6.321,-0.55],
      [-0.031,7.498,-0.55],
      [0.448,5.976,-0.55],
      [0.469,-7.133,-0.55],
      [-0.031,7.498,8.632],
      [-4.085,6.321,13.101],
      [-0.23,-7.339,13.247],
      [4.228,-6.024,11.322],
      [0.448,5.976,8.598],
      [0.448,5.976,11.348],
      [0.469,-7.133,11.291],
      [-3.218,4.915,12.638],
      [-3.218,4.915,11.318],
      [-2.029,5.259,11.327],
      [0.469,-7.133,12.476],
    ],
    faces: [
      [4,0,5],
      [4,1,2],
      [2,3,4],
      [1,4,5],
      [2,7,6],
      [6,3,2],
      [7,2,1],
      [1,8,7],
      [10,11,9],
      [0,4,10],
      [10,9,0],
      [12,5,0],
      [0,9,12],
      [13,14,15],
      [10,15,11],
      [14,13,16],
      [16,12,14],
      [3,6,10],
      [10,4,3],
      [12,1,5],
      [12,16,8],
      [1,12,8],
      [9,11,15],
      [14,12,15],
      [9,15,12],
      [10,6,15],
      [13,15,7],
      [8,16,13],
      [7,15,6],
      [7,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.032,7.497],[-4.086,6.319]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.56,3.0,0.72],[3.88,5.76,0.65],[6.77,8.64,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.56,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[-0.23,-7.341],[4.228,-6.026]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72],[3.82,5.42,0.65],[6.43,8.02,0.65],[9.03,10.63,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-56-amsterdam",
  name: "Utrechtsedwarsstraat 56 (Amsterdam)",
  description: "Utrechtsedwarsstraat 56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01427/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
