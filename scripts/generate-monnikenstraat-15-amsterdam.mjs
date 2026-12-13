// Monnikenstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177937",
  origin: [121800.09,487370.72],
  groundHeight: 44.276,
  groundSamplePoints: [[-2.48,-6.442],[-3.726,-5.955],[-1.234,-6.929],[-2.863,-7.42]],
  groundNapM: 1.286,
  parts: [
  {
    vertices: [
      [-1.873,-5.23,-0.55],
      [-1.817,-5.081,-0.55],
      [-4.473,-4.19,-0.55],
      [-0.689,6.141,-0.55],
      [4.58,4.034,-0.55],
      [0.503,-6.16,-0.55],
      [2.027,5.055,-0.55],
      [0.503,-6.16,10.15],
      [4.58,4.034,9.701],
      [2.027,5.055,14.127],
      [-0.689,6.141,9.635],
      [-1.873,-5.23,14.26],
      [-4.473,-4.19,9.96],
      [-1.817,-5.081,14.258],
    ],
    faces: [
      [1,2,3],
      [1,6,4],
      [1,5,0],
      [6,1,3],
      [5,1,4],
      [4,8,5],
      [7,5,8],
      [3,10,6],
      [9,6,10],
      [7,0,5],
      [0,7,11],
      [6,9,8],
      [8,4,6],
      [12,2,1],
      [1,13,12],
      [10,3,2],
      [2,12,10],
      [13,1,0],
      [0,11,13],
      [9,12,13],
      [12,9,10],
      [8,9,13],
      [11,7,13],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.481,-4.211],[0.503,-6.159]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.99,0.58],[5.07,7.23,0.58],[8.13,10.3,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.94,
    sill: true,
    ledge: 4.51,
    top: {"center":2.68,"width":4.27,"peak":16.76,"eave":10.79,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.579,4.035],[-0.69,6.142]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.81,0.608],[4.89,6.94,0.58],[7.84,9.88,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "monnikenstraat-15-amsterdam",
  name: "Monnikenstraat 15 (Amsterdam)",
  description: "Monnikenstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02888/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003809?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
