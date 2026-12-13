// Den Texstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179433",
  origin: [121378.74,485768.37],
  groundHeight: 44.135,
  groundSamplePoints: [[0.781,7.779],[2.461,7.612],[-0.899,7.947],[0.885,8.824]],
  groundNapM: 1.145,
  parts: [
  {
    vertices: [
      [-2.713,6.774,-0.55],
      [4.007,6.104,-0.55],
      [2.709,-6.769,-0.55],
      [-4.01,-6.09,-0.55],
      [4.007,6.104,14.409],
      [-2.713,6.774,14.402],
      [2.709,-6.769,14.116],
      [-4.01,-6.09,14.108],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.007,6.101],[-2.713,6.771]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.96,0.52],[5.04,7.33,0.52],[8.23,10.52,0.52],[11.42,13.72,0.52]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.36,
    sill: true,
    ledge: 4.48,
  },
  {
    line: [[-4.011,-6.093],[2.708,-6.771]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.87,0.52],[4.95,7.18,0.52],[8.08,10.31,0.52],[11.21,13.44,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-10-amsterdam",
  name: "Den Texstraat 10 (Amsterdam)",
  description: "Den Texstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00893/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
