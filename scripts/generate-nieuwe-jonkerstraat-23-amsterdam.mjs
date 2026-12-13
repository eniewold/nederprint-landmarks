// Nieuwe Jonkerstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181796",
  origin: [121985.58,487409.48],
  groundHeight: 44.699,
  groundSamplePoints: [[-3.47,-3.795],[-4.321,-3.008],[-2.619,-4.583],[-4.183,-4.566]],
  groundNapM: 1.709,
  parts: [
  {
    vertices: [
      [0.872,4.316,-0.55],
      [4.255,1.371,-0.55],
      [-0.851,-4.376,-0.55],
      [-4.256,-1.225,-0.55],
      [4.255,1.371,8.882],
      [0.872,4.316,8.873],
      [-0.851,-4.376,8.993],
      [-4.256,-1.225,8.982],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-4.255,-1.229],[-0.851,-4.38]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.62,0.65],[6.63,8.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.94,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-23-amsterdam",
  name: "Nieuwe Jonkerstraat 23 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
