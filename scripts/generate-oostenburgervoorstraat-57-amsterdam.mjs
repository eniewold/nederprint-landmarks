// Oostenburgervoorstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181591",
  origin: [123419.44,486989.28],
  groundHeight: 44.689,
  groundSamplePoints: [[-3.537,-3.673],[-4.992,-2.354],[-2.083,-4.992],[-4.243,-4.451]],
  groundNapM: 1.699,
  parts: [
  {
    vertices: [
      [-0.272,5.329,-0.55],
      [5.54,0.059,-0.55],
      [0.279,-5.301,-0.55],
      [-5.539,-0.025,-0.55],
      [-2.845,2.713,-0.55],
      [2.934,-2.595,-0.55],
      [-0.272,5.329,8.814],
      [-2.845,2.713,12.262],
      [-5.539,-0.025,8.703],
      [5.54,0.059,8.871],
      [0.279,-5.301,8.856],
      [2.934,-2.595,12.367],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.279,-5.311],[5.539,0.049]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.45,0.575],[4.53,6.33,0.575],[7.23,9.02,0.575]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.66,
    sill: true,
    ledge: 3.97,
    top: {"center":3.75,"width":6.43,"peak":12.1,"eave":9.51,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.54,-0.035],[0.279,-5.311]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.25,0.596],[4.33,5.98,0.58],[6.88,8.54,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgervoorstraat-57-amsterdam",
  name: "Oostenburgervoorstraat 57 (Amsterdam)",
  description: "Oostenburgervoorstraat 57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/31/TMX7316010203-002372/pano_0006_000016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004729?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
