// Kerkstraat 194 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167566",
  origin: [121159.07,486246.36],
  groundHeight: 44.685,
  groundSamplePoints: [[1.497,6.749],[0.476,6.973],[2.518,6.525],[1.722,7.774]],
  groundNapM: 1.695,
  parts: [
  {
    vertices: [
      [-0.834,5.89,-0.55],
      [3.25,4.994,-0.55],
      [0.838,-5.866,-0.55],
      [-3.244,-4.959,-0.55],
      [-1.131,-5.429,-0.55],
      [-2.533,-5.118,-0.55],
      [-0.08,5.725,-0.55],
      [1.265,5.43,-0.55],
      [0.838,-5.866,8.478],
      [3.25,4.994,8.496],
      [1.265,5.43,12.004],
      [-0.834,5.89,9.586],
      [-3.244,-4.959,9.437],
      [-2.533,-5.118,9.454],
      [-0.08,5.725,9.604],
      [-1.131,-5.429,11.958],
    ],
    faces: [
      [7,2,4],
      [0,5,3],
      [5,0,6],
      [2,7,1],
      [6,4,5],
      [4,6,7],
      [1,9,8],
      [8,2,1],
      [7,10,9],
      [9,1,7],
      [12,0,3],
      [0,12,11],
      [12,3,5],
      [5,13,12],
      [6,14,7],
      [10,7,14],
      [0,11,6],
      [14,6,11],
      [13,5,4],
      [4,15,13],
      [8,4,2],
      [4,8,15],
      [11,12,13],
      [13,14,11],
      [13,10,14],
      [10,13,15],
      [8,9,15],
      [10,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.25,4.982],[-0.834,5.878]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
    top: {"center":2.09,"width":3.1,"peak":11.94,"eave":9.4,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.245,-4.972],[0.837,-5.879]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72],[4.12,5.94,0.65],[6.95,8.78,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-194-amsterdam",
  name: "Kerkstraat 194 (Amsterdam)",
  description: "Kerkstraat 194 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00336/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
