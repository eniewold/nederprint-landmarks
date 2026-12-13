// Noorderkerkstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169131",
  origin: [120859.65,488151.61],
  groundHeight: 43.465,
  groundSamplePoints: [[4.248,1.074],[4.457,0.187],[4.038,1.962],[5.27,1.315]],
  groundNapM: 0.475,
  parts: [
  {
    vertices: [
      [-3.354,1.018,-0.55],
      [2.514,2.551,-0.55],
      [3.352,-0.999,-0.55],
      [-2.51,-2.534,-0.55],
      [-2.934,-0.75,-0.55],
      [2.885,0.981,-0.55],
      [-3.354,1.018,10.555],
      [-2.934,-0.75,10.182],
      [-2.934,-0.75,10.547],
      [2.885,0.981,10.493],
      [2.885,0.981,10.499],
      [2.514,2.551,10.507],
      [-2.51,-2.534,7.018],
      [3.352,-0.999,6.981],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,11],
      [11,1,0],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [12,4,3],
      [4,12,7],
      [13,3,2],
      [3,13,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,11,6],
      [12,9,7],
      [9,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.352,-1.011],[2.515,2.54]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.59,0.72],[3.78,5.26,0.65],[6.27,7.76,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.4,
    sill: false,
    ledge: 3.11,
    top: {"center":1.82,"width":2.57,"peak":10.79,"eave":8.25,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderkerkstraat-2-amsterdam",
  name: "Noorderkerkstraat 2 (Amsterdam)",
  description: "Noorderkerkstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track41_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
