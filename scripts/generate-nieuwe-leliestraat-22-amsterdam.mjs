// Nieuwe Leliestraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174695",
  origin: [120675.1,487676.83],
  groundHeight: 43.361,
  groundSamplePoints: [[-2.302,6.522],[-0.954,7.003],[-3.65,6.041],[-2.655,7.511]],
  groundNapM: 0.371,
  parts: [
  {
    vertices: [
      [-0.839,-6.212,-0.55],
      [-4.544,4.296,-0.55],
      [0.85,6.219,-0.55],
      [4.543,-4.255,-0.55],
      [4.511,-4.303,-0.55],
      [1.965,-5.212,-0.55],
      [-1.719,5.303,-0.55],
      [-1.719,5.303,16.272],
      [-4.544,4.296,12.202],
      [0.85,6.219,12.53],
      [4.543,-4.255,12.524],
      [-0.839,-6.212,12.256],
      [4.511,-4.303,12.586],
      [1.965,-5.212,16.296],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [6,2,3],
      [5,3,4],
      [5,6,3],
      [1,8,6],
      [7,6,8],
      [6,7,9],
      [9,2,6],
      [2,9,10],
      [10,3,2],
      [8,1,0],
      [0,11,8],
      [3,10,4],
      [12,4,10],
      [12,5,4],
      [5,12,13],
      [11,0,5],
      [5,13,11],
      [9,7,10],
      [12,10,13],
      [7,13,10],
      [8,13,7],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.84,-6.218],[4.541,-4.261]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.59,0.612],[4.67,6.7,0.58],[7.6,9.64,0.58],[10.54,12.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.21,
    sill: true,
    ledge: 4.11,
    top: {"center":2.86,"width":4.65,"peak":16.13,"eave":13.06,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.848,6.213],[-4.545,4.289]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.59,0.612],[4.67,6.7,0.58],[7.6,9.63,0.58],[10.53,12.56,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-22-amsterdam",
  name: "Nieuwe Leliestraat 22 (Amsterdam)",
  description: "Nieuwe Leliestraat 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_000504/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
