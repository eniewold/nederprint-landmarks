// Gietersstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173155",
  origin: [120511.12,487990.31],
  groundHeight: 43.592,
  groundSamplePoints: [[-1.364,5.702],[0.428,5.984],[-3.157,5.419],[-1.528,6.739]],
  groundNapM: 0.602,
  parts: [
  {
    vertices: [
      [4.375,-2.463,-0.55],
      [-3.21,-4.438,-0.55],
      [-4.739,3.803,-0.55],
      [2.43,4.934,-0.55],
      [3.693,0.133,-0.55],
      [-3.842,-1.034,-0.55],
      [-4.089,0.296,-0.55],
      [3.362,1.389,-0.55],
      [3.362,1.389,13.509],
      [2.43,4.934,8.906],
      [-4.089,0.296,13.532],
      [-3.842,-1.034,11.592],
      [-4.739,3.803,9.024],
      [3.693,0.133,11.655],
      [-3.21,-4.438,11.498],
      [4.375,-2.463,11.585],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,7],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [3,9,7],
      [8,7,9],
      [11,6,5],
      [6,11,10],
      [12,2,6],
      [6,10,12],
      [7,8,13],
      [13,4,7],
      [14,5,1],
      [5,14,11],
      [2,12,9],
      [9,3,2],
      [14,1,0],
      [0,15,14],
      [4,13,15],
      [15,0,4],
      [10,8,9],
      [9,12,10],
      [11,13,8],
      [8,10,11],
      [11,14,13],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.431,4.933],[-4.739,3.803]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.56,3.0,0.558],[3.88,5.75,0.558],[6.76,8.64,0.558]],
    depth: 0.41,
    arch: 0,
    crown: 9.56,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[-4.739,3.803],[-3.21,-4.44]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.42,0.624],[4.61,6.93,0.624],[7.94,10.26,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.21,-4.44],[4.375,-2.464]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.69,0.595],[3.88,5.53,0.595],[6.54,8.19,0.595],[9.2,10.85,0.595]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "gietersstraat-1-amsterdam",
  name: "Gietersstraat 1 (Amsterdam)",
  description: "Gietersstraat 1 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003712?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
