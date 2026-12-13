// Bloemstraat 151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174655",
  origin: [120335.6,487395.9],
  groundHeight: 43.364,
  groundSamplePoints: [[-4.083,-1.461],[-3.227,-3.738],[-4.938,0.817],[-5.066,-1.83]],
  groundNapM: 0.374,
  parts: [
  {
    vertices: [
      [4.587,-3.478,-0.55],
      [-1.104,-5.552,-0.55],
      [-4.525,3.558,-0.55],
      [-4.272,3.527,-0.55],
      [-4.305,3.637,-0.55],
      [1.023,5.524,-0.55],
      [1.37,4.643,-0.55],
      [1.673,-4.539,-0.55],
      [-4.305,3.637,12.435],
      [-4.272,3.527,12.649],
      [-4.525,3.558,12.38],
      [-1.104,-5.552,12.462],
      [1.023,5.524,12.312],
      [1.673,-4.539,15.962],
      [4.587,-3.478,12.733],
      [1.37,4.643,12.831],
      [1.37,4.643,14.082],
      [0.232,4.254,14.084],
      [-1.072,2.783,15.9],
    ],
    faces: [
      [3,4,5],
      [6,0,7],
      [3,1,2],
      [3,5,6],
      [1,3,7],
      [3,6,7],
      [8,4,3],
      [3,9,8],
      [10,2,1],
      [1,11,10],
      [2,10,3],
      [9,3,10],
      [4,8,12],
      [12,5,4],
      [11,1,7],
      [7,13,11],
      [14,7,0],
      [7,14,13],
      [15,16,17],
      [5,12,6],
      [15,6,12],
      [16,15,12],
      [6,15,14],
      [14,0,6],
      [9,18,17],
      [12,8,9],
      [17,16,12],
      [12,9,17],
      [13,18,9],
      [9,10,11],
      [11,13,9],
      [18,13,14],
      [15,17,18],
      [18,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.068,5.425],[-4.53,3.569]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.68,3.32,0.625],[4.07,6.2,0.625],[7.21,9.33,0.625],[10.34,12.46,0.625]],
    depth: 0.41,
    arch: 0,
    crown: 13.38,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[-4.53,3.569],[-1.108,-5.541]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.06,0.575],[4.25,6.28,0.575],[7.29,9.31,0.575],[10.32,12.34,0.575]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-151-amsterdam",
  name: "Bloemstraat 151 (Amsterdam)",
  description: "Bloemstraat 151 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00572/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
