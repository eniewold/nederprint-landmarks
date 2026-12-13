// Kerkstraat 360 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182950",
  origin: [121791.39,486230.44],
  groundHeight: 44.669,
  groundSamplePoints: [[-2.254,7.536],[-4.29,6.939],[-0.219,8.133],[-2.55,8.544]],
  groundNapM: 1.679,
  parts: [
  {
    vertices: [
      [5.933,-5.073,-0.55],
      [-2.155,-7.491,-0.55],
      [-5.944,5.048,-0.55],
      [2.181,7.479,-0.55],
      [3.342,3.593,-0.55],
      [-4.866,1.478,-0.55],
      [3.342,3.593,13.65],
      [3.342,3.593,10.984],
      [-4.866,1.478,11.098],
      [-4.866,1.478,13.652],
      [-2.155,-7.491,13.61],
      [-5.944,5.048,11.12],
      [2.181,7.479,11.009],
      [5.933,-5.073,13.609],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [8,9,6],
      [6,7,8],
      [8,5,1],
      [8,10,9],
      [10,8,1],
      [8,2,5],
      [2,8,11],
      [3,12,7],
      [7,4,3],
      [2,11,12],
      [12,3,2],
      [13,1,0],
      [1,13,10],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,12],
      [12,11,8],
      [9,10,6],
      [13,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.196,7.435],[-5.945,5.047]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.56,0.629],[3.75,5.28,0.629],[6.29,7.81,0.629],[8.82,10.35,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 10.99,
    sill: false,
    ledge: 3.08,
  },
  {
    line: [[-2.155,-7.492],[5.932,-5.073]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.21,0.627],[4.4,6.57,0.627],[7.58,9.75,0.627],[10.76,12.93,0.627]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-360-amsterdam",
  name: "Kerkstraat 360 (Amsterdam)",
  description: "Kerkstraat 360 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01318/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
