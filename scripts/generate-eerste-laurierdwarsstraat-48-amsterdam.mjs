// Eerste Laurierdwarsstraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169956",
  origin: [120531.48,487226.59],
  groundHeight: 43.452,
  groundSamplePoints: [[5.677,2.371],[6.12,1.329],[5.233,3.412],[6.643,2.782]],
  groundNapM: 0.462,
  parts: [
  {
    vertices: [
      [5.322,-0.255,-0.55],
      [-3.531,-3.967,-0.55],
      [-5.289,0.304,-0.55],
      [3.549,3.912,-0.55],
      [4.464,1.76,-0.55],
      [-4.38,-1.904,-0.55],
      [4.464,1.76,13.614],
      [3.549,3.912,10.312],
      [-4.38,-1.904,13.604],
      [-3.531,-3.967,10.307],
      [-5.289,0.304,10.232],
      [5.322,-0.255,10.379],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [9,6,8],
      [6,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.321,-0.241],[3.548,3.925]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,7.36,0.58],[8.26,10.48,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.12,
    sill: true,
    ledge: 4.58,
    top: {"center":2.26,"width":3.45,"peak":13.51,"eave":10.97,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.289,0.317],[-3.531,-3.954]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.04,0.72],[5.12,7.31,0.58],[8.21,10.41,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-laurierdwarsstraat-48-amsterdam",
  name: "Eerste Laurierdwarsstraat 48 (Amsterdam)",
  description: "Eerste Laurierdwarsstraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002550/pano_0000_000214/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
