// Zeeburgerpad 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156667",
  origin: [124995.98,486667.31],
  groundHeight: 43.667,
  groundSamplePoints: [[-0.08,8.351],[1.946,8.37],[-2.107,8.333],[-0.09,9.401]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [-3.989,-7.015,-0.55],
      [-4.119,6.969,-0.55],
      [3.987,7.044,-0.55],
      [4.139,-6.974,-0.55],
      [2.152,-6.969,-0.55],
      [0.518,-6.982,-0.55],
      [0.491,7.011,-0.55],
      [4.139,-6.974,4.097],
      [3.987,7.044,4.122],
      [2.152,-6.969,4.939],
      [0.518,-6.982,5.631],
      [0.491,7.011,5.603],
      [-4.119,6.969,3.697],
      [-3.989,-7.015,3.767],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [6,5,1],
      [2,4,6],
      [5,6,4],
      [2,8,7],
      [7,3,2],
      [7,4,3],
      [4,7,9],
      [9,5,4],
      [5,9,10],
      [6,11,8],
      [8,2,6],
      [12,1,0],
      [0,13,12],
      [1,12,6],
      [11,6,12],
      [13,0,5],
      [5,10,13],
      [7,8,9],
      [11,10,9],
      [11,9,8],
      [11,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.985,7.039],[-4.121,6.964]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.61,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.25,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-102-amsterdam",
  name: "Zeeburgerpad 102",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000285/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
