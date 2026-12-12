// Lijnbaansgracht 148 · pand 174199 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174199",
  origin: [120258.68,487145.02],
  groundHeight: 43.209,
  groundSamplePoints: [[-5.977,-2.356],[-5.415,-3.718],[-6.539,-0.995],[-6.947,-2.757]],
  groundNapM: 0.219,
  parts: [
  {
    vertices: [
      [5.847,-0.898,-0.55],
      [-3.603,-4.577,-0.55],
      [-5.852,0.868,-0.55],
      [3.6,4.545,-0.55],
      [-4.212,1.506,-0.55],
      [-1.926,-3.924,-0.55],
      [3.6,4.545,14.82],
      [-4.212,1.506,14.614],
      [-5.852,0.868,12.755],
      [-3.603,-4.577,12.684],
      [5.847,-0.898,14.793],
      [-1.926,-3.924,14.588],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,3],
      [6,3,7],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [9,1,5],
      [5,11,9],
      [11,5,0],
      [0,10,11],
      [7,8,9],
      [9,11,7],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.853,0.882],[-3.605,-4.564]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.4,0.72],[4.03,6.12,0.65],[7.13,9.21,0.65],[10.22,12.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.22,
    sill: false,
    ledge: 3.64,
    top: {"center":2.95,"width":4.81,"peak":16.0,"eave":13.07,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-148-12174199-amsterdam",
  name: "Lijnbaansgracht 148 · pand 174199",
  description: "De gevel aan de waterzijde is circa 5,89 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01312/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
