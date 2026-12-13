// Driekoningenstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167637",
  origin: [121005.04,487450.28],
  groundHeight: 43.636,
  groundSamplePoints: [[1.391,7.278],[0.279,7.481],[2.504,7.076],[1.579,8.311]],
  groundNapM: 0.646,
  parts: [
  {
    vertices: [
      [-3.378,-5.476,-0.55],
      [-1.074,6.362,-0.55],
      [-1.021,6.307,-0.55],
      [3.29,5.557,-0.55],
      [3.374,5.552,-0.55],
      [1.061,-6.34,-0.55],
      [-0.947,-5.948,-0.55],
      [1.293,5.905,-0.55],
      [1.061,-6.34,13.591],
      [3.374,5.552,13.566],
      [-3.378,-5.476,13.135],
      [-0.947,-5.948,16.606],
      [3.29,5.557,13.689],
      [1.293,5.905,16.675],
      [-1.021,6.307,13.384],
      [-1.074,6.362,13.296],
    ],
    faces: [
      [2,0,1],
      [3,4,5],
      [0,2,6],
      [7,3,5],
      [7,6,2],
      [6,7,5],
      [4,9,5],
      [8,5,9],
      [10,0,6],
      [6,11,10],
      [3,12,9],
      [9,4,3],
      [7,13,12],
      [12,3,7],
      [1,15,2],
      [14,2,15],
      [2,14,7],
      [13,7,14],
      [10,1,0],
      [1,10,15],
      [8,6,5],
      [6,8,11],
      [10,13,14],
      [14,15,10],
      [13,10,11],
      [8,9,12],
      [13,11,12],
      [8,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.374,5.545],[-1.075,6.355]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.29,0.58],[8.19,10.47,0.58],[11.37,13.64,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.28,
    sill: true,
    ledge: 4.45,
    top: {"center":2.26,"width":3.44,"peak":16.67,"eave":14.13,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "driekoningenstraat-11-amsterdam",
  name: "Driekoningenstraat 11 (Amsterdam)",
  description: "Driekoningenstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0004_000004/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003310?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
