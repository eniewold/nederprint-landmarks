// Reguliersdwarsstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175551",
  origin: [121203.9,486626.02],
  groundHeight: 43.778,
  groundSamplePoints: [[-1.382,-7.005],[-2.749,-6.7],[-0.015,-7.31],[-1.611,-8.03]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [1.648,-6.292,-0.55],
      [-3.821,-5.072,-0.55],
      [-1.523,6.369,-0.55],
      [3.728,5.159,-0.55],
      [-3.821,-5.072,9.094],
      [1.648,-6.292,8.994],
      [3.728,5.159,8.668],
      [-1.523,6.369,8.763],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.823,-5.078],[1.646,-6.297]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.602],[3.97,5.64,0.602],[6.65,8.33,0.602]],
    depth: 0.41,
    arch: 0,
    crown: 8.97,
    sill: false,
    ledge: 3.3,
  },
  {
    line: [[3.727,5.154],[-1.525,6.365]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.67,0.583],[3.86,5.44,0.583],[6.45,8.02,0.583]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-45-amsterdam",
  name: "Reguliersdwarsstraat 45 (Amsterdam)",
  description: "Reguliersdwarsstraat 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000048/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
