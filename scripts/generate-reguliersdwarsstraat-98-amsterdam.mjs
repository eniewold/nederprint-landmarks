// Reguliersdwarsstraat 98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253315",
  origin: [121444.37,486544.53],
  groundHeight: 44.156,
  groundSamplePoints: [[-2.339,-10.293],[-5.459,-9.584],[0.782,-11.002],[-2.572,-11.317]],
  groundNapM: 1.166,
  parts: [
  {
    vertices: [
      [4.201,-10.388,-0.55],
      [-8.28,-7.554,-0.55],
      [-4.202,10.392,-0.55],
      [8.281,7.562,-0.55],
      [-7.865,-5.725,-0.55],
      [4.763,-7.918,-0.55],
      [4.763,-7.918,12.899],
      [8.281,7.562,12.895],
      [4.763,-7.918,12.901],
      [-7.865,-5.725,12.904],
      [-4.202,10.392,12.9],
      [-8.28,-7.554,9.804],
      [4.201,-10.388,8.712],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [3,7,5],
      [6,5,7],
      [6,9,8],
      [10,2,4],
      [4,9,10],
      [12,1,0],
      [1,12,11],
      [11,4,1],
      [4,11,9],
      [2,10,7],
      [7,3,2],
      [6,8,12],
      [0,5,12],
      [6,12,5],
      [9,6,10],
      [7,10,6],
      [12,8,9],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.28,7.557],[-4.203,10.387]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.25,3.79,0.527],[4.98,7.95,0.527],[8.96,11.94,0.527]],
    depth: 0.41,
    arch: 0,
    crown: 12.86,
    sill: false,
    ledge: 4.59,
  },
  {
    line: [[-8.281,-7.559],[4.201,-10.394]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.03,0.685],[4.22,6.16,0.65],[7.17,9.1,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.203,10.387],[-8.281,-7.559]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.03,0.678],[4.22,6.22,0.65],[7.23,9.22,0.65],[10.23,12.22,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-98-amsterdam",
  name: "Reguliersdwarsstraat 98 (Amsterdam)",
  description: "Reguliersdwarsstraat 98 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01695/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
