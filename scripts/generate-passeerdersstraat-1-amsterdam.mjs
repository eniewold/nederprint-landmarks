// Passeerdersstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173821",
  origin: [120592.27,486789.65],
  groundHeight: 43.326,
  groundSamplePoints: [[-1.977,3.787],[-2.958,3.277],[-0.997,4.297],[-2.462,4.718]],
  groundNapM: 0.336,
  parts: [
  {
    vertices: [
      [3.306,-1.582,-0.55],
      [-0.616,-3.621,-0.55],
      [-3.315,1.565,-0.55],
      [0.607,3.606,-0.55],
      [-1.302,2.613,-0.55],
      [1.381,-2.583,-0.55],
      [0.607,3.606,6.446],
      [-1.302,2.613,10.02],
      [3.306,-1.582,6.449],
      [-3.315,1.565,6.126],
      [-0.616,-3.621,6.193],
      [1.381,-2.583,10.054],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,0],
      [8,0,6],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [10,1,5],
      [5,11,10],
      [8,5,0],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.607,3.61],[-3.315,1.569]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.89,0.72],[4.97,6.62,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.26,
    sill: true,
    ledge: 4.41,
    top: {"center":2.21,"width":3.34,"peak":9.94,"eave":7.11,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.616,-3.618],[3.306,-1.578]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.9,0.72],[4.98,6.63,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersstraat-1-amsterdam",
  name: "Passeerdersstraat 1 (Amsterdam)",
  description: "Passeerdersstraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00303/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004814?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
