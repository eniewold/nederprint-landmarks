// Kerkstraat 81 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177408",
  origin: [120910.08,486434.98],
  groundHeight: 44.246,
  groundSamplePoints: [[3.957,3.888],[3.175,4.686],[4.739,3.09],[4.707,4.623]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [1.429,4.526,-0.55],
      [4.556,1.334,-0.55],
      [-1.402,-4.53,-0.55],
      [-4.579,-1.387,-0.55],
      [-1.437,1.705,-0.55],
      [1.752,-1.427,-0.55],
      [1.429,4.526,12.635],
      [-1.437,1.705,15.53],
      [4.556,1.334,12.692],
      [1.752,-1.427,15.524],
      [-4.579,-1.387,12.025],
      [-1.402,-4.53,12.004],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [4,7,6],
      [6,0,4],
      [0,6,1],
      [8,1,6],
      [8,5,1],
      [5,8,9],
      [3,10,4],
      [7,4,10],
      [11,3,2],
      [3,11,10],
      [11,2,5],
      [5,9,11],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.578,-1.372],[-1.402,-4.517]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.27,0.58],[7.17,9.01,0.58],[9.91,11.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.4,
    sill: true,
    ledge: 3.86,
    top: {"center":2.23,"width":3.39,"peak":14.83,"eave":12.25,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.556,1.347],[1.429,4.54]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.52,0.72],[4.6,6.58,0.58],[7.48,9.46,0.58],[10.36,12.34,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-81-amsterdam",
  name: "Kerkstraat 81 (Amsterdam)",
  description: "Kerkstraat 81 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00198/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
