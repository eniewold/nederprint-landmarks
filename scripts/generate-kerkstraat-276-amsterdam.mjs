// Kerkstraat 276 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179299",
  origin: [121375.41,486193.72],
  groundHeight: 44.956,
  groundSamplePoints: [[2.255,9.725],[3.791,9.358],[0.719,10.091],[2.499,10.746]],
  groundNapM: 1.966,
  parts: [
  {
    vertices: [
      [-1.131,9.157,-0.55],
      [5.013,7.692,-0.55],
      [2.089,-4.875,-0.55],
      [1.116,-9.129,-0.55],
      [-4.997,-7.729,-0.55],
      [-4.412,-7.862,-0.55],
      [2.061,8.396,-0.55],
      [0.754,-9.045,-0.55],
      [2.061,8.396,11.751],
      [-1.131,9.157,6.681],
      [5.013,7.692,6.889],
      [-4.997,-7.729,6.588],
      [0.754,-9.045,7.541],
      [0.754,-9.045,7.225],
      [1.116,-9.129,6.945],
      [-4.412,-7.862,7.514],
      [2.089,-4.875,6.95],
      [0.801,-8.846,7.538],
      [-1.145,-5.696,11.705],
    ],
    faces: [
      [2,4,0],
      [2,6,1],
      [2,3,7],
      [4,2,5],
      [6,2,0],
      [5,2,7],
      [0,9,6],
      [8,6,9],
      [6,8,10],
      [10,1,6],
      [11,0,4],
      [0,11,9],
      [14,7,3],
      [13,14,12],
      [7,14,13],
      [13,5,7],
      [5,13,15],
      [1,10,2],
      [16,2,10],
      [2,16,14],
      [14,3,2],
      [13,12,17],
      [11,4,5],
      [5,15,11],
      [15,17,18],
      [17,15,13],
      [18,8,9],
      [18,11,15],
      [11,18,9],
      [16,10,8],
      [12,14,17],
      [8,18,16],
      [16,17,14],
      [17,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.014,7.679],[-1.13,9.144]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.14,0.654],[5.22,7.04,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.68,
    sill: true,
    ledge: 4.66,
    top: {"center":3.16,"width":5.24,"peak":12.56,"eave":7.53,"form":"hals","depth":0.17},
  },
  {
    line: [[-4.996,-7.741],[1.117,-9.141]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.16,0.651],[5.24,7.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-276-amsterdam",
  name: "Kerkstraat 276 (Amsterdam)",
  description: "Kerkstraat 276 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01236/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
