// Nieuwe Kerkstraat 114 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183000",
  origin: [122308.13,486382.42],
  groundHeight: 44.396,
  groundSamplePoints: [[-2.635,9.567],[-1.353,9.947],[-3.917,9.186],[-2.934,10.573]],
  groundNapM: 1.406,
  parts: [
  {
    vertices: [
      [-4.818,7.513,-0.55],
      [0.311,9.037,-0.55],
      [4.194,-3.653,-0.55],
      [1.527,-4.47,-0.55],
      [3.474,-10.827,-0.55],
      [1.026,-11.575,-0.55],
      [1.544,-4.523,-0.55],
      [-0.874,-5.368,-0.55],
      [0.311,9.037,19.333],
      [-4.818,7.513,19.304],
      [-0.874,-5.368,19.372],
      [-0.874,-5.368,14.914],
      [1.544,-4.523,14.852],
      [1.544,-4.523,19.385],
      [1.527,-4.47,19.385],
      [4.194,-3.653,19.4],
      [1.026,-11.575,14.828],
      [3.474,-10.827,14.765],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [0,9,1],
      [8,1,9],
      [13,11,12],
      [11,13,10],
      [3,14,12],
      [12,6,3],
      [13,12,14],
      [14,3,2],
      [2,15,14],
      [1,8,2],
      [15,2,8],
      [16,7,5],
      [7,16,11],
      [17,5,4],
      [5,17,16],
      [11,0,7],
      [11,10,9],
      [0,11,9],
      [6,12,17],
      [17,4,6],
      [15,8,14],
      [10,13,14],
      [9,14,8],
      [9,10,14],
      [11,16,17],
      [17,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.313,9.034],[-4.815,7.511]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.52,0.579],[4.6,6.69,0.579],[7.59,9.67,0.579],[10.57,12.66,0.579],[13.56,15.65,0.579],[16.55,18.63,0.579]],
    depth: 0.41,
    arch: 0.35,
    crown: 19.27,
    sill: true,
    ledge: 4.04,
  },
  {
    line: [[3.476,-10.829],[1.53,-4.472]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.08,0.511],[5.16,7.54,0.511],[8.44,10.83,0.511],[11.73,14.11,0.511]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-114-amsterdam",
  name: "Nieuwe Kerkstraat 114 (Amsterdam)",
  description: "Nieuwe Kerkstraat 114 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02753/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
