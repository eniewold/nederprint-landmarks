// Den Texstraat 44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179096",
  origin: [121490.03,485757.03],
  groundHeight: 44.116,
  groundSamplePoints: [[0.798,7.878],[-0.7,8.031],[2.295,7.726],[0.904,8.923]],
  groundNapM: 1.126,
  parts: [
  {
    vertices: [
      [2.338,-6.839,-0.55],
      [-3.653,-6.235,-0.55],
      [-2.334,6.842,-0.55],
      [3.657,6.232,-0.55],
      [-3.653,-6.235,13.516],
      [2.338,-6.839,13.492],
      [3.657,6.232,13.713],
      [-2.334,6.842,13.738],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[3.656,6.23],[-2.334,6.84]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.74,0.634],[4.82,6.96,0.58],[7.86,10.0,0.58],[10.9,13.03,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.67,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[-3.653,-6.237],[2.338,-6.841]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.68,0.634],[4.76,6.85,0.58],[7.75,9.84,0.58],[10.74,12.83,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-44-amsterdam",
  name: "Den Texstraat 44 (Amsterdam)",
  description: "Den Texstraat 44 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00871/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
