// Nieuwe Westerdokstraat 300 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167531",
  origin: [121248.56,488278.58],
  groundHeight: 44.85,
  groundSamplePoints: [[-2.064,-2.18],[-1.382,-2.827],[-2.747,-1.532],[-2.787,-2.941]],
  groundNapM: 1.86,
  parts: [
  {
    vertices: [
      [0.231,-2.502,-0.55],
      [-2.267,-0.131,-0.55],
      [-2.181,-0.049,-0.55],
      [-2.403,0.19,-0.55],
      [-0.216,2.493,-0.55],
      [2.501,-0.088,-0.55],
      [-2.267,-0.131,3.256],
      [0.231,-2.502,3.262],
      [2.501,-0.088,3.248],
      [-2.181,-0.049,3.255],
      [-2.403,0.19,3.255],
      [-0.216,2.493,3.241],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [5,8,0],
      [7,0,8],
      [1,6,9],
      [9,2,1],
      [10,3,2],
      [2,9,10],
      [4,11,5],
      [8,5,11],
      [11,4,3],
      [3,10,11],
      [6,1,0],
      [0,7,6],
      [11,10,9],
      [7,8,9],
      [9,6,7],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.499,-0.082],[-0.218,2.499]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.56,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.218,2.499],[-2.5,0.095]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.23,-2.496],[2.499,-0.082]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.5,0.095],[0.23,-2.496]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.58,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-westerdokstraat-300-amsterdam",
  name: "Nieuwe Westerdokstraat 300 (Amsterdam)",
  description: "Nieuwe Westerdokstraat 300 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02407/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001665?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
