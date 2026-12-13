// Kerkstraat 418 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182621",
  origin: [121911.25,486271.36],
  groundHeight: 44.168,
  groundSamplePoints: [[-1.076,3.278],[0.499,3.786],[-2.652,2.769],[-1.399,4.277]],
  groundNapM: 1.178,
  parts: [
  {
    vertices: [
      [-3.811,0.977,-0.55],
      [2.452,3.113,-0.55],
      [3.723,-1.174,-0.55],
      [-2.467,-3.012,-0.55],
      [-3.475,-0.021,-0.55],
      [2.742,2.137,-0.55],
      [-3.811,0.977,7.798],
      [-3.475,-0.021,8.031],
      [2.742,2.137,8.967],
      [2.742,2.137,8.053],
      [-3.475,-0.021,8.965],
      [-2.467,-3.012,9.104],
      [2.452,3.113,7.828],
      [3.723,-1.174,9.119],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [7,4,3],
      [7,11,10],
      [11,7,3],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,5],
      [9,5,12],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.489,3.01],[-3.812,0.976]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.24,0.509],[5.32,7.24,0.509]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.88,
    sill: true,
    ledge: 4.76,
  },
  {
    line: [[-2.468,-3.013],[3.722,-1.174]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.2,0.663],[4.28,5.9,0.58],[6.8,8.42,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-418-amsterdam",
  name: "Kerkstraat 418 (Amsterdam)",
  description: "Kerkstraat 418 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01293/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
