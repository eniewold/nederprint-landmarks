// Nieuwe Leliestraat 50 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168762",
  origin: [120589.58,487650.07],
  groundHeight: 43.762,
  groundSamplePoints: [[3.398,-9.509],[1.864,-10.03],[4.932,-8.987],[3.736,-10.503]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-6.023,7.117,-0.55],
      [0.082,9.292,-0.55],
      [6.034,-7.198,-0.55],
      [-0.06,-9.223,-0.55],
      [-0.102,-9.285,-0.55],
      [-4.026,1.584,-0.55],
      [1.848,4.399,-0.55],
      [-6.023,7.117,3.602],
      [-4.026,1.584,3.503],
      [1.848,4.399,12.592],
      [1.848,4.399,3.571],
      [-4.026,1.584,12.617],
      [-0.06,-9.223,12.832],
      [6.034,-7.198,12.822],
      [-0.102,-9.285,12.833],
      [0.082,9.292,3.659],
    ],
    faces: [
      [6,0,1],
      [5,2,3],
      [3,4,5],
      [0,6,5],
      [2,5,6],
      [8,0,5],
      [0,8,7],
      [8,11,10],
      [9,10,11],
      [13,3,2],
      [3,13,12],
      [10,9,13],
      [2,6,10],
      [10,13,2],
      [8,5,4],
      [8,14,11],
      [14,8,4],
      [0,7,1],
      [15,1,7],
      [3,12,4],
      [14,4,12],
      [1,15,10],
      [10,6,1],
      [9,11,13],
      [12,13,11],
      [14,12,11],
      [7,8,10],
      [10,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.105,-9.274],[6.031,-7.187]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.664],[4.2,6.17,0.65],[7.18,9.16,0.65],[10.17,12.14,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.78,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-50-amsterdam",
  name: "Nieuwe Leliestraat 50 (Amsterdam)",
  description: "Nieuwe Leliestraat 50 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00060/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
