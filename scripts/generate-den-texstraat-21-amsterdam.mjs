// Den Texstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179512",
  origin: [121424.72,485791.89],
  groundHeight: 44.128,
  groundSamplePoints: [[-0.789,-7.847],[-2.304,-7.692],[0.726,-8.002],[-0.896,-8.892]],
  groundNapM: 1.138,
  parts: [
  {
    vertices: [
      [2.379,-6.811,-0.55],
      [-3.681,-6.192,-0.55],
      [-2.373,6.814,-0.55],
      [3.687,6.204,-0.55],
      [-3.681,-6.192,14.155],
      [2.379,-6.811,14.3],
      [3.687,6.204,14.149],
      [-2.373,6.814,14.003],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.682,-6.194],[2.378,-6.814]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.89,0.639],[4.97,7.21,0.58],[8.11,10.36,0.58],[11.26,13.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.14,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[3.687,6.202],[-2.374,6.812]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.84,0.639],[4.92,7.13,0.58],[8.03,10.25,0.58],[11.15,13.36,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-21-amsterdam",
  name: "Den Texstraat 21 (Amsterdam)",
  description: "Den Texstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00885/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
