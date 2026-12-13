// Tuinstraat 100 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173626",
  origin: [120657.82,487831.01],
  groundHeight: 44.021,
  groundSamplePoints: [[-3.751,-1.316],[-2.419,-5.088],[-5.082,2.456],[-4.741,-1.666]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [0.188,-8.404,-0.55],
      [-5.14,6.685,-0.55],
      [-0.199,8.43,-0.55],
      [5.136,-6.681,-0.55],
      [-2.205,7.721,-0.55],
      [2.753,-7.51,-0.55],
      [2.753,-7.51,9.457],
      [5.136,-6.681,5.799],
      [-0.199,8.43,6.371],
      [-2.205,7.721,9.455],
      [-5.14,6.685,5.63],
      [0.188,-8.404,6.118],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [7,5,3],
      [5,7,6],
      [2,8,7],
      [7,3,2],
      [4,9,8],
      [8,2,4],
      [10,1,0],
      [0,11,10],
      [11,0,5],
      [5,6,11],
      [1,10,4],
      [9,4,10],
      [6,9,10],
      [10,11,6],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.186,-8.411],[5.135,-6.688]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.38,3.4,0.569],[4.9,6.34,0.569]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.7,
    sill: true,
    ledge: 4.06,
    top: {"center":2.62,"width":4.16,"peak":9.32,"eave":6.55,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.141,6.677],[0.186,-8.411]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.3,0.565],[4.38,5.68,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.135,-6.688],[-0.2,8.422]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.49,0.566],[4.57,5.99,0.566]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.2,8.422],[-5.141,6.677]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.65,0.569],[4.73,6.24,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-100-amsterdam",
  name: "Tuinstraat 100 (Amsterdam)",
  description: "Tuinstraat 100 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00947/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
