// Hazenstraat 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170200",
  origin: [120480.89,487042.06],
  groundHeight: 43.439,
  groundSamplePoints: [[-4.371,-1.878],[-4.01,-2.805],[-4.732,-0.952],[-5.349,-2.259]],
  groundNapM: 0.449,
  parts: [
  {
    vertices: [
      [-3.834,0.452,-0.55],
      [2.35,3.215,-0.55],
      [3.795,-0.492,-0.55],
      [-2.39,-3.253,-0.55],
      [2.992,-0.85,-0.55],
      [1.933,3.028,-0.55],
      [-3.144,-1.318,-0.55],
      [1.933,3.028,8.595],
      [1.933,3.028,5.806],
      [-3.834,0.452,8.598],
      [2.35,3.215,5.873],
      [-3.144,-1.318,11.288],
      [-2.39,-3.253,8.385],
      [3.795,-0.492,5.966],
      [2.058,1.024,11.26],
      [2.058,1.024,5.76],
      [2.992,-0.85,8.33],
      [2.992,-0.85,5.837],
    ],
    faces: [
      [4,3,6],
      [6,0,5],
      [5,1,2],
      [5,4,6],
      [4,5,2],
      [0,9,8],
      [8,5,0],
      [7,8,9],
      [5,8,1],
      [10,1,8],
      [12,6,3],
      [6,12,11],
      [9,0,6],
      [6,11,9],
      [1,10,2],
      [13,2,10],
      [8,7,15],
      [14,15,7],
      [15,14,16],
      [16,17,15],
      [17,3,4],
      [17,16,12],
      [3,17,12],
      [17,4,2],
      [2,13,17],
      [9,11,7],
      [14,7,11],
      [12,16,14],
      [14,11,12],
      [8,15,10],
      [13,10,15],
      [17,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.835,0.465],[-2.391,-3.241]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.08,0.58],[6.98,8.67,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.31,
    sill: true,
    ledge: 3.83,
  },
  {
    line: [[3.883,-0.411],[2.349,3.227]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72],[4.06,5.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-35-amsterdam",
  name: "Hazenstraat 35 (Amsterdam)",
  description: "Hazenstraat 35 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track21_Sphere_00038/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
