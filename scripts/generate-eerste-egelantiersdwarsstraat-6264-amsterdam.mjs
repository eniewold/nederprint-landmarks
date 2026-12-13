// Eerste Egelantiersdwarsstraat 62–64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173624",
  origin: [120737.52,487784.36],
  groundHeight: 43.462,
  groundSamplePoints: [[-5.537,-1.999],[-5.939,-0.843],[-5.135,-3.154],[-6.529,-2.344]],
  groundNapM: 0.472,
  parts: [
  {
    vertices: [
      [-5.065,0.763,-0.55],
      [3.453,3.869,-0.55],
      [5.062,-0.752,-0.55],
      [-3.456,-3.859,-0.55],
      [3.578,3.511,-0.55],
      [4.831,-0.089,-0.55],
      [-4.326,-1.359,-0.55],
      [-4.326,-1.359,14.183],
      [-3.456,-3.859,11.641],
      [3.453,3.869,11.961],
      [-5.065,0.763,11.938],
      [3.578,3.511,12.339],
      [5.062,-0.752,11.58],
      [4.831,-0.089,12.255],
      [2.745,1.257,14.166],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [6,4,5],
      [5,3,6],
      [0,4,6],
      [8,6,3],
      [6,8,7],
      [0,10,1],
      [9,1,10],
      [1,9,4],
      [11,4,9],
      [10,0,6],
      [6,7,10],
      [12,3,2],
      [3,12,8],
      [4,11,13],
      [13,5,4],
      [5,13,12],
      [12,2,5],
      [10,7,14],
      [11,9,14],
      [10,14,9],
      [11,14,13],
      [7,8,14],
      [13,14,12],
      [8,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.06,-0.76],[3.452,3.861]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.7,3.52,0.531],[4.15,6.01,0.531],[6.91,8.76,0.531],[10.22,12.08,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.44,
    sill: true,
    ledge: 3.87,
  },
  {
    line: [[-5.066,0.756],[-3.458,-3.866]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.35,0.532],[4.43,6.28,0.532],[7.18,9.04,0.532],[9.94,11.79,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-6264-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 62–64 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 62–64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01233/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
