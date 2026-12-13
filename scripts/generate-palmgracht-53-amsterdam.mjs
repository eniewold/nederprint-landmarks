// Palmgracht 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172525",
  origin: [120687.24,488340.21],
  groundHeight: 43.455,
  groundSamplePoints: [[-1.535,7.053],[-0.37,7.333],[-2.7,6.774],[-1.779,8.074]],
  groundNapM: 0.465,
  parts: [
  {
    vertices: [
      [-3.549,5.192,-0.55],
      [1.111,6.309,-0.55],
      [3.475,-3.555,-0.55],
      [0.971,-4.157,-0.55],
      [1.676,-7.091,-0.55],
      [-0.48,-7.61,-0.55],
      [-1.319,-4.111,-0.55],
      [1.118,-4.122,-0.55],
      [-1.418,5.704,-0.55],
      [-0.48,-7.61,2.694],
      [1.676,-7.091,2.726],
      [0.971,-4.157,1.152],
      [1.111,6.309,10.075],
      [-1.418,5.704,13.06],
      [1.118,-4.122,1.153],
      [3.475,-3.555,10.243],
      [-3.549,5.192,10.46],
      [-1.319,-4.111,1.049],
      [-1.319,-4.111,10.234],
      [1.06,-3.899,1.116],
      [1.06,-3.899,13.028],
      [1.118,-4.122,13.027],
    ],
    faces: [
      [7,1,2],
      [7,6,8],
      [3,4,5],
      [8,6,0],
      [1,7,8],
      [6,3,5],
      [6,7,3],
      [9,5,4],
      [4,10,9],
      [3,11,4],
      [10,4,11],
      [8,13,12],
      [12,1,8],
      [11,3,7],
      [7,14,11],
      [1,12,2],
      [15,2,12],
      [0,16,8],
      [13,8,16],
      [17,0,6],
      [17,18,16],
      [0,17,16],
      [17,6,5],
      [5,9,17],
      [18,17,19],
      [19,20,18],
      [20,19,14],
      [14,21,20],
      [14,7,2],
      [14,15,21],
      [15,14,2],
      [16,20,13],
      [20,16,18],
      [9,10,11],
      [19,17,11],
      [11,14,19],
      [9,11,17],
      [13,20,15],
      [15,12,13],
      [21,15,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.11,6.299],[-3.55,5.182]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.02,0.519],[5.1,7.29,0.519],[8.19,10.38,0.519]],
    depth: 0.41,
    arch: 0,
    crown: 11.02,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-53-amsterdam",
  name: "Palmgracht 53 (Amsterdam)",
  description: "Palmgracht 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00809/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
