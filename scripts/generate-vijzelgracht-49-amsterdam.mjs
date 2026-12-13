// Vijzelgracht 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175483",
  origin: [121228.07,485968.21],
  groundHeight: 44.003,
  groundSamplePoints: [[-0.592,-3.42],[1.503,-3.722],[-2.688,-3.119],[-0.742,-4.459]],
  groundNapM: 1.013,
  parts: [
  {
    vertices: [
      [-3.621,2.829,-0.55],
      [4.625,1.334,-0.55],
      [3.791,-2.674,-0.55],
      [-4.591,-1.467,-0.55],
      [-4.111,0.661,-0.55],
      [4.264,-0.399,-0.55],
      [-3.621,2.829,8.627],
      [-4.111,0.661,12.887],
      [3.791,-2.674,8.202],
      [4.264,-0.399,12.948],
      [4.625,1.334,9.551],
      [-4.591,-1.467,8.435],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [7,8,9],
      [8,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.622,2.816],[-4.591,-1.481]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.36,0.58],[7.26,9.07,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
    top: {"center":2.2,"width":3.32,"peak":13.28,"eave":9.56,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.591,-1.481],[3.791,-2.687]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.29,0.628],[4.37,6.04,0.58],[6.94,8.62,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelgracht-49-amsterdam",
  name: "Vijzelgracht 49 (Amsterdam)",
  description: "Vijzelgracht 49 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00128/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005291?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
