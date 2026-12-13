// Eerste Leliedwarsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172615",
  origin: [120642.17,487695.12],
  groundHeight: 43.59,
  groundSamplePoints: [[-5.786,-1.911],[-6.14,-0.944],[-5.432,-2.878],[-6.772,-2.271]],
  groundNapM: 0.6,
  parts: [
  {
    vertices: [
      [5.208,-0.483,-0.55],
      [-3.809,-3.375,-0.55],
      [-5.223,0.493,-0.55],
      [3.838,3.399,-0.55],
      [-4.34,0.777,-0.55],
      [-2.788,-3.048,-0.55],
      [3.838,3.399,10.432],
      [-4.34,0.777,9.335],
      [-4.34,0.777,10.337],
      [-2.788,-3.048,9.31],
      [-2.788,-3.048,10.312],
      [-3.809,-3.375,7.532],
      [5.208,-0.483,10.405],
      [-5.223,0.493,7.798],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [11,1,5],
      [5,9,11],
      [3,6,12],
      [12,0,3],
      [11,2,1],
      [2,11,13],
      [9,5,0],
      [9,12,10],
      [12,9,0],
      [2,13,4],
      [7,4,13],
      [6,8,10],
      [10,12,6],
      [9,13,11],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.225,0.487],[-3.811,-3.382]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.51,0.72],[5.59,7.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.42,
    sill: true,
    ledge: 5.03,
  },
  {
    line: [[5.207,-0.49],[3.879,3.271]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.75,0.72],[4.83,6.83,0.58],[7.73,9.73,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leliedwarsstraat-3-amsterdam",
  name: "Eerste Leliedwarsstraat 3 (Amsterdam)",
  description: "Eerste Leliedwarsstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002990/pano_0012_000278/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002550?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
