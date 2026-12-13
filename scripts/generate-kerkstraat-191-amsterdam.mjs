// Kerkstraat 191 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176154",
  origin: [121144.29,486271.65],
  groundHeight: 43.541,
  groundSamplePoints: [[1.43,6.184],[2.744,5.876],[0.115,6.492],[1.669,7.206]],
  groundNapM: 0.551,
  parts: [
  {
    vertices: [
      [1.504,-5.48,-0.55],
      [-3.751,-4.249,-0.55],
      [-1.506,5.497,-0.55],
      [3.751,4.266,-0.55],
      [1.241,4.854,-0.55],
      [-0.991,-4.895,-0.55],
      [3.751,4.266,9.045],
      [1.241,4.854,12.539],
      [-3.751,-4.249,8.392],
      [-0.991,-4.895,12.546],
      [1.504,-5.48,9.072],
      [-1.506,5.497,8.403],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.752,-4.261],[1.504,-5.492]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.48,0.584],[4.56,6.37,0.58],[7.27,9.09,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.73,
    sill: true,
    ledge: 4.0,
    top: {"center":2.7,"width":4.32,"peak":12.36,"eave":9.58,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.751,4.254],[-1.507,5.485]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.47,0.584],[4.55,6.36,0.58],[7.26,9.06,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-191-amsterdam",
  name: "Kerkstraat 191 (Amsterdam)",
  description: "Kerkstraat 191 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00340/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
