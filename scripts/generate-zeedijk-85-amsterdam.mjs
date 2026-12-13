// Zeedijk 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182478",
  origin: [121862.56,487495.85],
  groundHeight: 45.037,
  groundSamplePoints: [[2.191,3.389],[0.97,4.019],[3.413,2.759],[2.672,4.322]],
  groundNapM: 2.047,
  parts: [
  {
    vertices: [
      [1.321,-3.747,-0.55],
      [-3.821,-1.007,-0.55],
      [-2.081,3.023,-0.55],
      [-2.009,2.99,-0.55],
      [-0.909,3.382,-0.55],
      [-0.872,3.453,-0.55],
      [4.016,0.933,-0.55],
      [2.878,-1.044,-0.55],
      [-2.605,1.81,-0.55],
      [2.878,-1.044,16.627],
      [4.016,0.933,13.146],
      [-2.605,1.81,16.649],
      [-3.821,-1.007,12.458],
      [-2.081,3.023,14.637],
      [-0.872,3.453,13.197],
      [-0.909,3.382,13.32],
      [-2.009,2.99,14.628],
      [1.321,-3.747,12.361],
    ],
    faces: [
      [4,5,6],
      [1,7,0],
      [7,1,8],
      [8,2,3],
      [7,4,6],
      [4,7,8],
      [4,8,3],
      [6,10,7],
      [9,7,10],
      [12,8,1],
      [8,12,11],
      [13,2,8],
      [8,11,13],
      [14,5,4],
      [4,15,14],
      [5,14,10],
      [10,6,5],
      [3,16,15],
      [15,4,3],
      [17,1,0],
      [1,17,12],
      [2,13,16],
      [16,3,2],
      [7,9,17],
      [17,0,7],
      [16,13,11],
      [10,14,15],
      [11,9,16],
      [15,16,9],
      [10,15,9],
      [17,9,11],
      [11,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.081,3.019],[-3.821,-1.011]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.76,0.72],[4.84,6.99,0.58],[7.89,10.05,0.58],[10.95,13.1,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.74,
    sill: true,
    ledge: 4.28,
    top: {"center":2.19,"width":3.31,"peak":16.61,"eave":13.59,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.016,0.929],[-0.871,3.449]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.82,0.593],[4.9,7.1,0.58],[8.0,10.19,0.58],[11.09,13.29,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-85-amsterdam",
  name: "Zeedijk 85 (Amsterdam)",
  description: "Zeedijk 85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/27/TMX7316010203-002356/pano_0003_000112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
