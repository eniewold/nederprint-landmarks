// Eerste Lindendwarsstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173032",
  origin: [120773.61,488114.1],
  groundHeight: 43.391,
  groundSamplePoints: [[-5.707,-1.533],[-5.397,-2.906],[-6.017,-0.16],[-6.731,-1.764]],
  groundNapM: 0.401,
  parts: [
  {
    vertices: [
      [-4.346,-1.417,-0.55],
      [-4.317,-1.224,-0.55],
      [-4.384,-1.245,-0.55],
      [-5.009,1.523,-0.55],
      [3.6,3.986,-0.55],
      [5.15,-1.413,-0.55],
      [-3.77,-3.969,-0.55],
      [4.315,1.497,-0.55],
      [-4.346,-1.417,9.087],
      [-3.77,-3.969,5.111],
      [3.6,3.986,5.803],
      [-5.009,1.523,5.426],
      [4.315,1.497,9.401],
      [5.15,-1.413,4.786],
      [-4.384,-1.245,9.354],
      [-4.317,-1.224,9.355],
    ],
    faces: [
      [1,5,6],
      [6,0,1],
      [1,2,3],
      [3,4,7],
      [5,1,7],
      [1,3,7],
      [9,0,6],
      [0,9,8],
      [3,11,4],
      [10,4,11],
      [4,10,7],
      [12,7,10],
      [13,6,5],
      [6,13,9],
      [11,3,2],
      [2,14,11],
      [8,1,0],
      [1,8,15],
      [7,12,13],
      [13,5,7],
      [14,2,1],
      [1,15,14],
      [8,12,15],
      [12,8,9],
      [12,9,13],
      [10,11,15],
      [15,12,10],
      [14,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.01,1.51],[-3.77,-3.981]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.604],[4.01,5.54,0.604]],
    depth: 0.41,
    arch: 0,
    crown: 6.18,
    sill: false,
    ledge: 3.34,
  },
  {
    line: [[5.149,-1.426],[3.6,3.974]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.603],[4.12,5.76,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-lindendwarsstraat-7-amsterdam",
  name: "Eerste Lindendwarsstraat 7 (Amsterdam)",
  description: "Eerste Lindendwarsstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_1354_Track02_Sphere_00356/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002551?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
