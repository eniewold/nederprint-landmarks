// Eerste Laurierdwarsstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170024",
  origin: [120524.32,487288.0],
  groundHeight: 43.696,
  groundSamplePoints: [[-6.278,-2.39],[-6.714,-1.323],[-5.841,-3.457],[-7.249,-2.788]],
  groundNapM: 0.706,
  parts: [
  {
    vertices: [
      [-3.852,-3.901,-0.55],
      [-5.407,0.444,-0.55],
      [2.366,3.633,-0.55],
      [3.227,1.535,-0.55],
      [6.12,2.724,-0.55],
      [6.944,0.525,-0.55],
      [2.648,-1.236,-0.55],
      [0.793,2.986,-0.55],
      [2.648,-1.236,12.733],
      [2.648,-1.236,12.354],
      [0.793,2.986,12.354],
      [0.793,2.986,12.71],
      [-5.407,0.444,12.343],
      [6.12,2.724,12.271],
      [3.227,1.535,12.325],
      [6.944,0.525,12.273],
      [2.366,3.633,12.324],
      [-3.852,-3.901,12.348],
    ],
    faces: [
      [6,0,1],
      [7,2,3],
      [3,4,5],
      [7,6,1],
      [6,7,3],
      [6,3,5],
      [10,11,9],
      [8,9,11],
      [1,12,7],
      [10,7,12],
      [11,10,12],
      [3,14,13],
      [13,4,3],
      [4,13,5],
      [15,5,13],
      [2,16,3],
      [14,3,16],
      [7,10,16],
      [16,2,7],
      [15,6,5],
      [6,15,9],
      [17,0,6],
      [9,8,17],
      [17,6,9],
      [12,1,0],
      [0,17,12],
      [16,10,14],
      [15,13,14],
      [9,14,10],
      [9,15,14],
      [8,11,12],
      [12,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.901,0.255],[-4.155,-4.013]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.22,0.58],[7.12,8.94,0.58],[9.84,11.67,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.31,
    sill: true,
    ledge: 3.83,
  },
  {
    line: [[6.12,2.736],[3.226,1.549]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.29,0.72],[4.37,6.18,0.58],[7.08,8.89,0.58],[9.79,11.6,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-laurierdwarsstraat-15-amsterdam",
  name: "Eerste Laurierdwarsstraat 15 (Amsterdam)",
  description: "Eerste Laurierdwarsstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track23_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
