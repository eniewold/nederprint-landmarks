// Den Texstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179377",
  origin: [121415.63,485764.54],
  groundHeight: 44.174,
  groundSamplePoints: [[0.798,7.894],[-0.729,8.049],[2.326,7.739],[0.904,8.939]],
  groundNapM: 1.184,
  parts: [
  {
    vertices: [
      [2.396,-6.849,-0.55],
      [-3.714,-6.232,-0.55],
      [-2.393,6.863,-0.55],
      [3.717,6.244,-0.55],
      [-3.714,-6.232,13.938],
      [2.396,-6.849,13.898],
      [3.717,6.244,14.04],
      [-2.393,6.863,14.081],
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
    line: [[3.717,6.241],[-2.393,6.861]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.85,0.643],[4.93,7.14,0.58],[8.04,10.25,0.58],[11.15,13.36,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.0,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[-3.714,-6.235],[2.396,-6.852]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.8,0.643],[4.88,7.07,0.58],[7.97,10.15,0.58],[11.05,13.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-22-amsterdam",
  name: "Den Texstraat 22 (Amsterdam)",
  description: "Den Texstraat 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00886/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
