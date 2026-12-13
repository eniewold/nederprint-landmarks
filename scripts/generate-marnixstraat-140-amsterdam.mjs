// Marnixstraat 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169810",
  origin: [120235.44,487584.89],
  groundHeight: 44.372,
  groundSamplePoints: [[6.946,-2.73],[6.369,-4.193],[7.523,-1.266],[7.923,-3.115]],
  groundNapM: 1.382,
  parts: [
  {
    vertices: [
      [-4.532,5.149,-0.55],
      [6.848,0.684,-0.55],
      [4.54,-5.171,-0.55],
      [-6.84,-0.706,-0.55],
      [5.704,-2.221,-0.55],
      [-5.64,2.339,-0.55],
      [6.848,0.684,12.824],
      [-4.532,5.149,12.776],
      [-5.64,2.339,15.867],
      [-6.84,-0.706,12.626],
      [5.704,-2.221,16.019],
      [4.54,-5.171,12.879],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [9,3,2],
      [2,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.536,-5.162],[6.844,0.693]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.64,0.653],[4.72,6.79,0.58],[7.69,9.75,0.58],[10.65,12.72,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.36,
    sill: true,
    ledge: 4.16,
    top: {"center":3.15,"width":5.21,"peak":16.83,"eave":13.21,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.537,5.159],[-6.845,-0.697]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.61,0.653],[4.69,6.73,0.58],[7.63,9.68,0.58],[10.58,12.62,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-140-amsterdam",
  name: "Marnixstraat 140 (Amsterdam)",
  description: "Marnixstraat 140 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02134/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
