// Eerste Bloemdwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174016",
  origin: [120553.93,487533.82],
  groundHeight: 43.688,
  groundSamplePoints: [[-3.337,-1.249],[-2.869,-2.495],[-3.804,-0.003],[-4.32,-1.618]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [3.007,-1.741,-0.55],
      [-1.135,-3.278,-0.55],
      [-3.005,1.708,-0.55],
      [1.155,3.249,-0.55],
      [2.084,0.747,-0.55],
      [-2.118,-0.656,-0.55],
      [2.084,0.747,13.764],
      [1.155,3.249,9.77],
      [-3.005,1.708,9.909],
      [-2.118,-0.656,13.686],
      [-1.135,-3.278,9.632],
      [3.007,-1.741,9.92],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [10,6,9],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.008,1.717],[-1.138,-3.267]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.75,0.577],[3.94,5.38,0.577],[6.39,7.82,0.577],[8.83,10.26,0.577]],
    depth: 0.41,
    arch: 0,
    crown: 10.62,
    sill: false,
    ledge: 2.99,
    top: {"center":2.66,"width":4.24,"peak":17.22,"eave":10.47,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-1-amsterdam",
  name: "Eerste Bloemdwarsstraat 1 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00857/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
