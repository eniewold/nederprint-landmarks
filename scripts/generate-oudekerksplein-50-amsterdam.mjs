// Oudekerksplein 50 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177737",
  origin: [121638.9,487457.61],
  groundHeight: 44.212,
  groundSamplePoints: [[1.794,4.012],[0.836,4.429],[2.751,3.594],[2.213,4.974]],
  groundNapM: 1.222,
  parts: [
  {
    vertices: [
      [-3.019,-1.917,-0.55],
      [-0.72,3.474,-0.55],
      [-0.656,3.448,-0.55],
      [-0.597,3.585,-0.55],
      [3.169,1.943,-0.55],
      [0.436,-3.667,-0.55],
      [-3.02,-2.012,-0.55],
      [0.911,2.927,-0.55],
      [-1.452,-2.763,-0.55],
      [-3.019,-1.917,11.02],
      [-3.02,-2.012,11.085],
      [-1.452,-2.763,14.163],
      [0.436,-3.667,10.958],
      [3.169,1.943,10.248],
      [0.911,2.927,14.028],
      [-0.597,3.585,11.113],
      [-0.656,3.448,11.114],
      [-0.72,3.474,10.992],
    ],
    faces: [
      [0,1,2],
      [2,3,7],
      [8,4,5],
      [0,8,6],
      [7,0,2],
      [4,8,7],
      [0,7,8],
      [9,0,6],
      [6,10,9],
      [10,6,8],
      [8,11,10],
      [4,13,5],
      [12,5,13],
      [3,15,7],
      [14,7,15],
      [7,14,13],
      [13,4,7],
      [12,8,5],
      [8,12,11],
      [15,3,2],
      [2,16,15],
      [1,17,2],
      [16,2,17],
      [17,1,0],
      [0,9,17],
      [12,13,11],
      [14,11,13],
      [11,9,10],
      [9,11,14],
      [14,15,16],
      [9,16,17],
      [9,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.169,1.939],[-0.661,3.609]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.95,0.72],[5.03,7.42,0.58],[8.32,10.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.63,
    sill: true,
    ledge: 4.75,
    top: {"center":2.09,"width":3.1,"peak":14.02,"eave":11.48,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.661,3.609],[-3.021,-2.015]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.33,0.64],[5.41,7.89,0.58],[8.79,11.27,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-50-amsterdam",
  name: "Oudekerksplein 50 (Amsterdam)",
  description: "Oudekerksplein 50 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track12_Sphere_00027/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
