// Pand 12181717 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181717",
  origin: [122836.74,487236.57],
  groundHeight: 44.523,
  groundSamplePoints: [[1.636,-3.05],[-0.565,-4.23]],
  groundNapM: 1.533,
  parts: [
  {
    vertices: [
      [-5.397,-0.493,-0.55],
      [3.411,4.228,-0.55],
      [5.404,0.512,-0.55],
      [-3.404,-4.211,-0.55],
      [5.404,0.512,16.149],
      [3.411,4.228,17.064],
      [-3.404,-4.211,16.11],
      [-5.397,-0.493,17.025],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [6,3,2],
      [2,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.409,4.218],[-5.398,-0.504]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.72,0.587],[4.8,7.0,0.58],[7.9,10.1,0.58],[11.0,13.2,0.58],[14.1,16.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.402,0.501],[3.409,4.218]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.73,0.58],[7.63,9.7,0.58],[10.6,12.68,0.58],[13.58,15.66,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.398,-0.504],[-3.405,-4.221]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.56,0.72],[4.64,6.71,0.58],[7.61,9.68,0.58],[10.58,12.66,0.58],[13.56,15.63,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181717-amsterdam",
  name: "Pand 12181717 (Amsterdam)",
  description: "Pand 12181717 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000475/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
