// Egelantiersstraat 161–163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174434",
  origin: [120357.99,487665.09],
  groundHeight: 43.374,
  groundSamplePoints: [[-1.945,5.433],[-0.021,6.132],[-3.869,4.734],[-2.304,6.42]],
  groundNapM: 0.384,
  parts: [
  {
    vertices: [
      [5.028,-1.892,-0.55],
      [-2.158,-4.826,-0.55],
      [-1.913,-5.444,-0.55],
      [-2.377,-5.61,-0.55],
      [-5.329,2.756,-0.55],
      [-5.138,2.82,-0.55],
      [-5.163,2.901,-0.55],
      [2.36,5.58,-0.55],
      [-2.158,-4.826,8.31],
      [5.028,-1.892,8.286],
      [-5.163,2.901,8.358],
      [-5.138,2.82,8.358],
      [2.36,5.58,8.331],
      [-5.329,2.756,8.359],
      [-2.377,-5.61,8.308],
      [-1.913,-5.444,8.307],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,6,7],
      [5,0,1],
      [4,1,3],
      [0,5,7],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,9],
      [9,0,7],
      [4,13,11],
      [11,5,4],
      [14,4,3],
      [4,14,13],
      [1,8,15],
      [15,2,1],
      [15,3,2],
      [3,15,14],
      [11,13,8],
      [12,10,11],
      [8,9,11],
      [14,15,8],
      [12,11,9],
      [14,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.364,5.562],[-5.332,2.766]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.55,0.614],[3.74,5.19,0.614],[6.2,7.65,0.614]],
    depth: 0.41,
    arch: 0,
    crown: 8.29,
    sill: false,
    ledge: 3.07,
  },
  {
    line: [[-2.583,-5.0],[4.991,-1.907]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.54,0.614],[3.73,5.17,0.614],[6.18,7.61,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-161163-amsterdam",
  name: "Egelantiersstraat 161–163 (Amsterdam)",
  description: "Egelantiersstraat 161–163 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/17/TMX7316010203-002043/pano_0000_003239/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
