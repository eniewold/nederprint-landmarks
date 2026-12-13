// Driekoningenstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167630",
  origin: [121018.45,487447.55],
  groundHeight: 43.66,
  groundSamplePoints: [[1.444,7.525],[0.245,7.744],[2.643,7.306],[1.633,8.558]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [-3.605,-5.746,-0.55],
      [-1.196,6.644,-0.55],
      [-1.12,6.658,-0.55],
      [3.6,5.767,-0.55],
      [1.179,-6.677,-0.55],
      [-0.886,-6.275,-0.55],
      [1.244,6.212,-0.55],
      [1.179,-6.677,10.674],
      [3.6,5.767,10.132],
      [-0.886,-6.275,13.817],
      [-1.196,6.644,10.351],
      [-3.605,-5.746,10.055],
      [1.244,6.212,13.714],
      [-1.12,6.658,10.449],
    ],
    faces: [
      [3,4,5],
      [6,0,1],
      [1,2,6],
      [6,3,5],
      [0,6,5],
      [3,8,4],
      [7,4,8],
      [7,5,4],
      [5,7,9],
      [11,1,0],
      [1,11,10],
      [2,13,6],
      [12,6,13],
      [6,12,8],
      [8,3,6],
      [1,10,2],
      [13,2,10],
      [11,0,5],
      [5,9,11],
      [7,8,9],
      [12,9,8],
      [11,9,12],
      [12,13,10],
      [10,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.599,5.759],[-1.196,6.635]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.02,0.529],[5.1,7.29,0.529],[8.19,10.38,0.529]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.02,
    sill: true,
    ledge: 4.54,
    top: {"center":2.44,"width":3.79,"peak":13.66,"eave":10.87,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "driekoningenstraat-5-amsterdam",
  name: "Driekoningenstraat 5 (Amsterdam)",
  description: "Driekoningenstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0004_000008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003310?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
