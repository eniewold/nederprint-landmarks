// Tweede Leeghwaterstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180868",
  origin: [123906.81,487015.7],
  groundHeight: 43.952,
  groundSamplePoints: [[3.82,3.803],[2.764,4.886],[4.876,2.72],[4.571,4.536]],
  groundNapM: 0.962,
  parts: [
  {
    vertices: [
      [0.741,5.027,-0.55],
      [5.0,0.731,-0.55],
      [-0.821,-5.039,-0.55],
      [-3.696,-2.137,-0.55],
      [-3.539,-1.975,-0.55],
      [-4.942,-0.61,-0.55],
      [2.179,-2.065,-0.55],
      [-2.046,2.263,-0.55],
      [5.0,0.731,13.692],
      [0.741,5.027,13.684],
      [-2.046,2.263,16.551],
      [-0.821,-5.039,12.304],
      [2.179,-2.065,16.593],
      [-3.539,-1.975,12.474],
      [-3.696,-2.137,12.245],
      [-4.942,-0.61,12.409],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [4,5,7],
      [1,7,0],
      [2,4,6],
      [4,7,6],
      [0,9,1],
      [8,1,9],
      [7,10,9],
      [9,0,7],
      [11,2,6],
      [6,12,11],
      [14,4,3],
      [4,14,13],
      [14,3,2],
      [2,11,14],
      [5,15,7],
      [10,7,15],
      [15,5,4],
      [4,13,15],
      [8,6,1],
      [6,8,12],
      [14,11,13],
      [10,15,13],
      [12,13,11],
      [12,10,13],
      [9,10,8],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.966,0.695],[0.741,5.026]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.636],[3.83,5.47,0.636],[6.48,8.11,0.636],[9.12,10.76,0.636],[11.77,13.4,0.636]],
    depth: 0.41,
    arch: 0,
    crown: 14.04,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-leeghwaterstraat-4-amsterdam",
  name: "Tweede Leeghwaterstraat 4 (Amsterdam)",
  description: "Tweede Leeghwaterstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_002294/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002586?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
