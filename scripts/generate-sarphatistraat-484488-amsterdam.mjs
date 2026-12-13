// Sarphatistraat 484–488 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180601",
  origin: [123103.94,486259.7],
  groundHeight: 44.693,
  groundSamplePoints: [[-4.42,6.443],[-3.219,7.27],[-5.622,5.615],[-5.016,7.307]],
  groundNapM: 1.703,
  parts: [
  {
    vertices: [
      [1.243,-6.979,-0.55],
      [-6.06,3.676,-0.55],
      [-1.351,6.92,-0.55],
      [-1.215,6.719,-0.55],
      [-1.116,6.782,-0.55],
      [6.055,-3.68,-0.55],
      [-5.225,2.457,-0.55],
      [-0.464,5.831,-0.55],
      [1.243,-6.979,18.027],
      [6.055,-3.68,18.018],
      [-0.464,5.831,19.07],
      [-5.225,2.457,19.071],
      [-1.215,6.719,16.371],
      [-1.351,6.92,15.806],
      [-1.116,6.782,16.384],
      [-6.06,3.676,15.627],
    ],
    faces: [
      [3,6,1],
      [1,2,3],
      [3,4,7],
      [6,5,0],
      [7,6,3],
      [5,6,7],
      [9,0,5],
      [0,9,8],
      [7,10,9],
      [9,5,7],
      [8,6,0],
      [6,8,11],
      [2,13,3],
      [12,3,13],
      [3,12,4],
      [14,4,12],
      [15,1,6],
      [6,11,15],
      [1,15,2],
      [13,2,15],
      [4,14,7],
      [10,7,14],
      [9,10,11],
      [11,8,9],
      [15,11,12],
      [12,13,15],
      [10,14,12],
      [10,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.252,6.986],[-6.057,3.676]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.71,0.621],[4.79,6.97,0.58],[7.87,10.05,0.58],[10.95,13.14,0.58],[14.04,16.22,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.86,
    sill: true,
    ledge: 4.23,
  },
  {
    line: [[1.247,-6.978],[6.059,-3.679]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.0,0.621],[5.08,7.48,0.58],[8.38,10.78,0.58],[11.68,14.09,0.58],[14.99,17.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatistraat-484488-amsterdam",
  name: "Sarphatistraat 484–488 (Amsterdam)",
  description: "Sarphatistraat 484–488 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00874/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004461?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
