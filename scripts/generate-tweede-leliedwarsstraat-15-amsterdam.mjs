// Tweede Leliedwarsstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169976",
  origin: [120520.3,487627.99],
  groundHeight: 43.712,
  groundSamplePoints: [[-3.823,-1.35],[-3.528,-2.189],[-4.118,-0.511],[-4.814,-1.698]],
  groundNapM: 0.722,
  parts: [
  {
    vertices: [
      [-2.986,0.339,-0.55],
      [-3.002,0.813,-0.55],
      [1.944,2.575,-0.55],
      [3.151,-0.769,-0.55],
      [-1.957,-2.589,-0.55],
      [2.482,1.084,-0.55],
      [-2.621,-0.7,-0.55],
      [-1.957,-2.589,7.364],
      [3.151,-0.769,7.501],
      [-2.621,-0.7,9.971],
      [2.482,1.084,10.065],
      [1.944,2.575,8.064],
      [-3.002,0.813,8.013],
      [-2.986,0.339,8.581],
    ],
    faces: [
      [1,2,5],
      [5,3,4],
      [1,6,0],
      [6,1,5],
      [6,5,4],
      [7,4,3],
      [3,8,7],
      [7,6,4],
      [6,7,9],
      [5,10,8],
      [8,3,5],
      [1,12,2],
      [11,2,12],
      [2,11,5],
      [10,5,11],
      [12,1,0],
      [0,13,12],
      [13,0,6],
      [6,9,13],
      [7,10,9],
      [10,7,8],
      [11,12,13],
      [9,10,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.139,0.775],[-1.96,-2.58]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.51,0.72],[5.59,7.79,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.43,
    sill: true,
    ledge: 5.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-leliedwarsstraat-15-amsterdam",
  name: "Tweede Leliedwarsstraat 15 (Amsterdam)",
  description: "Tweede Leliedwarsstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_003756/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002587?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
