// Derde Egelantiersdwarsstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170104",
  origin: [120480.11,487693.38],
  groundHeight: 43.493,
  groundSamplePoints: [[-7.046,-2.658],[-7.422,-1.659],[-6.669,-3.656],[-8.028,-3.028]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [4.991,4.152,-0.55],
      [6.557,0.167,-0.55],
      [-5.026,-4.189,-0.55],
      [-6.533,-0.195,-0.55],
      [6.557,0.167,11.135],
      [4.991,4.152,11.19],
      [-5.026,-4.189,11.187],
      [-6.533,-0.195,11.242],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[6.554,0.178],[4.987,4.162]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.78,0.72],[4.86,7.07,0.58],[7.97,10.19,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.11,
    sill: true,
    ledge: 4.58,
  },
  {
    line: [[-6.536,-0.184],[-5.029,-4.178]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.08,0.72],[5.16,7.39,0.58],[8.29,10.52,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-egelantiersdwarsstraat-20-amsterdam",
  name: "Derde Egelantiersdwarsstraat 20 (Amsterdam)",
  description: "Derde Egelantiersdwarsstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00207/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002604?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
