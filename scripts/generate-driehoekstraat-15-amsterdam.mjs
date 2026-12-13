// Driehoekstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176783",
  origin: [120702.41,488401.11],
  groundHeight: 43.769,
  groundSamplePoints: [[-5.335,-1.543],[-5.097,-2.671],[-5.573,-0.416],[-6.362,-1.76]],
  groundNapM: 0.779,
  parts: [
  {
    vertices: [
      [-4.489,0.994,-0.55],
      [5.096,3.361,-0.55],
      [5.552,1.201,-0.55],
      [1.968,0.316,-0.55],
      [2.464,-2.034,-0.55],
      [-3.537,-3.516,-0.55],
      [2.287,0.394,-0.55],
      [1.911,2.575,-0.55],
      [2.287,0.394,5.653],
      [2.287,0.394,3.825],
      [1.911,2.575,3.496],
      [1.911,2.575,5.59],
      [5.552,1.201,3.763],
      [-3.537,-3.516,5.807],
      [2.464,-2.034,5.725],
      [1.968,0.316,5.658],
      [5.096,3.361,3.436],
      [-4.489,0.994,5.678],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [7,1,2],
      [7,6,3],
      [0,3,5],
      [6,7,2],
      [10,11,9],
      [8,9,11],
      [12,6,2],
      [6,12,9],
      [14,5,4],
      [5,14,13],
      [3,15,4],
      [14,4,15],
      [7,10,16],
      [16,1,7],
      [1,16,2],
      [12,2,16],
      [17,0,5],
      [5,13,17],
      [0,17,10],
      [10,7,0],
      [11,10,17],
      [9,3,6],
      [9,8,15],
      [3,9,15],
      [10,9,12],
      [12,16,10],
      [13,14,15],
      [11,17,15],
      [15,8,11],
      [13,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.49,0.99],[-3.538,-3.519]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.56,0.72],[3.75,5.02,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.66,
    sill: false,
    ledge: 3.08,
  },
  {
    line: [[1.967,0.312],[5.552,1.197]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.06,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driehoekstraat-15-amsterdam",
  name: "Driehoekstraat 15 (Amsterdam)",
  description: "Driehoekstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00821/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003309?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
