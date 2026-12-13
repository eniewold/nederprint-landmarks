// Vierwindendwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176994",
  origin: [120967.77,488962.65],
  groundHeight: 44.206,
  groundSamplePoints: [[-6.826,-0.625],[-6.921,0.453],[-6.731,-1.702],[-7.872,-0.717]],
  groundNapM: 1.216,
  parts: [
  {
    vertices: [
      [-5.671,1.652,-0.55],
      [5.353,2.624,-0.55],
      [5.7,-1.588,-0.55],
      [-5.291,-2.657,-0.55],
      [5.353,2.624,7.846],
      [-5.671,1.652,8.154],
      [5.7,-1.588,7.898],
      [-5.291,-2.657,8.206],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-5.671,1.649],[-5.291,-2.661]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.49,0.72],[3.68,5.08,0.65],[6.09,7.48,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.12,
    sill: false,
    ledge: 3.01,
  },
  {
    line: [[5.7,-1.592],[5.354,2.621]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.64,0.72],[4.83,7.19,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vierwindendwarsstraat-10-amsterdam",
  name: "Vierwindendwarsstraat 10 (Amsterdam)",
  description: "Vierwindendwarsstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001899/pano_0000_001571/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005288?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
