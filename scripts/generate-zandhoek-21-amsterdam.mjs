// Zandhoek 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180355",
  origin: [121171.64,488992.96],
  groundHeight: 43.98,
  groundSamplePoints: [[-5.137,0.476],[-5.238,-0.662],[-5.036,1.614],[-6.183,0.569]],
  groundNapM: 0.99,
  parts: [
  {
    vertices: [
      [3.575,-2.622,-0.55],
      [-3.995,-1.916,-0.55],
      [-3.591,2.636,-0.55],
      [4.0,1.927,-0.55],
      [3.797,-0.239,-0.55],
      [-3.784,0.462,-0.55],
      [-3.784,0.462,5.456],
      [-3.995,-1.916,2.5],
      [-3.591,2.636,2.767],
      [3.797,-0.239,5.451],
      [4.0,1.927,2.771],
      [3.575,-2.622,2.488],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,3],
      [10,3,8],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.59,2.633],[-3.995,-1.92]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.37,
    sill: false,
    ledge: null,
    top: {"center":2.29,"width":3.49,"peak":5.76,"eave":3.22,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.0,1.924],[-3.59,2.633]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.74,0.582]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.995,-1.92],[3.575,-2.626]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.46,0.581]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.575,-2.626],[4.0,1.924]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandhoek-21-amsterdam",
  name: "Zandhoek 21 (Amsterdam)",
  description: "Zandhoek 21 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00574/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005549?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
