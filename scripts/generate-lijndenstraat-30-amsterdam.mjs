// Lijndenstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170778",
  origin: [123949.34,487117.81],
  groundHeight: 43.951,
  groundSamplePoints: [[-2.674,2.703],[-4.086,1.304],[-1.263,4.101],[-3.413,3.449]],
  groundNapM: 0.961,
  parts: [
  {
    vertices: [
      [1.099,4.541,-0.55],
      [4.55,1.075,-0.55],
      [-1.086,-4.533,-0.55],
      [-4.547,-1.052,-0.55],
      [1.247,4.394,-0.55],
      [1.822,-1.639,-0.55],
      [-3.865,-0.376,-0.55],
      [4.55,1.075,14.289],
      [1.247,4.394,14.235],
      [-3.865,-0.376,14.171],
      [-4.547,-1.052,13.142],
      [-1.086,-4.533,13.244],
      [1.822,-1.639,17.639],
      [1.099,4.541,14.081],
      [1.247,4.394,14.446],
      [1.067,4.208,14.46],
      [-0.231,0.444,17.592],
    ],
    faces: [
      [4,1,5],
      [6,2,3],
      [4,6,0],
      [6,4,5],
      [2,6,5],
      [4,8,1],
      [7,1,8],
      [3,10,6],
      [9,6,10],
      [10,3,2],
      [2,11,10],
      [7,5,1],
      [5,7,12],
      [11,2,5],
      [5,12,11],
      [6,9,13],
      [13,0,6],
      [0,13,4],
      [8,4,13],
      [14,8,13],
      [14,15,8],
      [9,10,11],
      [12,16,11],
      [9,11,16],
      [9,16,15],
      [14,13,15],
      [9,15,13],
      [12,7,16],
      [15,16,7],
      [8,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.55,1.073],[1.099,4.54]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.05,0.531],[5.13,7.5,0.531],[8.4,10.76,0.531],[11.66,14.03,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.67,
    sill: true,
    ledge: 4.57,
  },
  {
    line: [[1.099,4.54],[-4.548,-1.053]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.01,0.601],[5.09,7.43,0.58],[8.33,10.67,0.58],[11.57,13.9,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-30-amsterdam",
  name: "Lijndenstraat 30 (Amsterdam)",
  description: "Lijndenstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track31_Sphere_00008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
