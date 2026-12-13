// Eerste Laurierdwarsstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169595",
  origin: [120523.22,487247.22],
  groundHeight: 43.638,
  groundSamplePoints: [[5.449,2.307],[5.107,3.208],[5.791,1.405],[6.431,2.679]],
  groundNapM: 0.648,
  parts: [
  {
    vertices: [
      [3.504,3.619,-0.55],
      [4.871,0.013,-0.55],
      [-4.181,-3.711,-0.55],
      [-5.057,-1.582,-0.55],
      [-3.275,-0.656,-0.55],
      [-3.601,0.294,-0.55],
      [-3.66,0.278,-0.55],
      [-3.798,0.615,-0.55],
      [-2.471,-3.008,-0.55],
      [-3.218,-0.826,-0.55],
      [-3.275,-0.656,11.254],
      [-3.218,-0.826,8.387],
      [-3.218,-0.826,11.279],
      [-3.798,0.615,11.07],
      [-3.66,0.278,11.119],
      [-3.601,0.294,11.119],
      [3.504,3.619,10.927],
      [4.871,0.013,11.447],
      [-5.057,-1.582,8.185],
      [-4.181,-3.711,8.551],
      [-2.471,-3.008,8.738],
      [-2.471,-3.008,11.59],
    ],
    faces: [
      [5,7,0],
      [9,1,8],
      [8,2,3],
      [7,5,6],
      [8,3,9],
      [4,5,0],
      [1,9,0],
      [9,4,0],
      [11,4,9],
      [11,12,10],
      [4,11,10],
      [13,7,6],
      [6,14,13],
      [14,6,5],
      [5,15,14],
      [7,13,16],
      [16,0,7],
      [0,16,1],
      [17,1,16],
      [3,18,9],
      [11,9,18],
      [18,3,2],
      [2,19,18],
      [12,11,20],
      [20,21,12],
      [20,8,1],
      [20,17,21],
      [17,20,1],
      [19,2,8],
      [8,20,19],
      [15,5,4],
      [4,10,15],
      [11,18,20],
      [19,20,18],
      [13,14,15],
      [17,16,12],
      [12,21,17],
      [13,15,16],
      [10,12,16],
      [15,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.871,0.025],[3.503,3.631]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,7.28,0.58],[8.18,10.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.01,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-laurierdwarsstraat-22-amsterdam",
  name: "Eerste Laurierdwarsstraat 22 (Amsterdam)",
  description: "Eerste Laurierdwarsstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002550/pano_0000_000218/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
