// Tweede Goudsbloemdwarsstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169434",
  origin: [120749.64,488203.02],
  groundHeight: 43.453,
  groundSamplePoints: [[-4.122,-0.924],[-3.754,-2.519],[-4.49,0.672],[-5.145,-1.16]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-3.448,2.531,-0.55],
      [-3.465,2.599,-0.55],
      [2.074,3.765,-0.55],
      [3.579,-2.468,-0.55],
      [-2.069,-3.8,-0.55],
      [-3.528,2.519,-0.55],
      [-0.932,3.132,-0.55],
      [0.485,-3.198,-0.55],
      [3.579,-2.468,9.658],
      [2.074,3.765,9.804],
      [-0.932,3.132,14.686],
      [-3.528,2.519,10.288],
      [-2.069,-3.8,10.382],
      [0.485,-3.198,14.709],
      [-3.448,2.531,10.42],
      [-3.465,2.599,10.417],
    ],
    faces: [
      [7,2,3],
      [0,7,4],
      [4,5,0],
      [0,1,6],
      [2,7,6],
      [7,0,6],
      [2,9,8],
      [8,3,2],
      [6,10,9],
      [9,2,6],
      [11,5,4],
      [4,12,11],
      [8,7,3],
      [7,8,13],
      [12,4,7],
      [7,13,12],
      [5,11,0],
      [14,0,11],
      [15,1,0],
      [0,14,15],
      [1,15,6],
      [10,6,15],
      [9,10,8],
      [13,8,10],
      [10,15,14],
      [14,11,12],
      [14,13,10],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.543,2.571],[-2.07,-3.811]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.6,0.668],[3.79,5.35,0.65],[6.36,7.92,0.65],[8.93,10.49,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.13,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[2.074,3.754],[-3.543,2.571]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.613],[3.78,5.33,0.613],[6.34,7.89,0.613],[8.9,10.45,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-goudsbloemdwarsstraat-15-amsterdam",
  name: "Tweede Goudsbloemdwarsstraat 15 (Amsterdam)",
  description: "Tweede Goudsbloemdwarsstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01218/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
