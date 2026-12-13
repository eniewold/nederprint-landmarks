// Den Texstraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169015",
  origin: [121502.28,485755.8],
  groundHeight: 44.128,
  groundSamplePoints: [[0.791,7.888],[-0.751,8.041],[2.333,7.736],[0.894,8.933]],
  groundNapM: 1.138,
  parts: [
  {
    vertices: [
      [-2.425,6.852,-0.55],
      [3.743,6.243,-0.55],
      [2.422,-6.854,-0.55],
      [-3.746,-6.23,-0.55],
      [3.743,6.243,13.964],
      [-2.425,6.852,14.029],
      [2.422,-6.854,13.952],
      [-3.746,-6.23,14.017],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.742,6.24],[-2.426,6.85]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.82,0.646],[4.9,7.1,0.58],[8.0,10.2,0.58],[11.1,13.3,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.94,
    sill: true,
    ledge: 4.34,
  },
  {
    line: [[-3.746,-6.233],[2.421,-6.856]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.82,0.647],[4.9,7.09,0.58],[7.99,10.19,0.58],[11.09,13.28,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-48-amsterdam",
  name: "Den Texstraat 48 (Amsterdam)",
  description: "Den Texstraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00869/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
