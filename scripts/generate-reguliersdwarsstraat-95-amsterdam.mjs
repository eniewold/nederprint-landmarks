// Reguliersdwarsstraat 95 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179389",
  origin: [121401.75,486582.22],
  groundHeight: 43.661,
  groundSamplePoints: [[-1.844,-8.451],[-0.326,-8.815],[-3.361,-8.088],[-2.088,-9.473]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [1.506,-7.858,-0.55],
      [-4.565,-6.405,-0.55],
      [-1.507,7.886,-0.55],
      [4.562,6.401,-0.55],
      [1.432,7.167,-0.55],
      [-1.699,-7.091,-0.55],
      [4.562,6.401,12.148],
      [1.432,7.167,16.525],
      [-4.565,-6.405,12.396],
      [-1.699,-7.091,16.498],
      [1.506,-7.858,12.022],
      [-1.507,7.886,12.313],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.565,-6.412],[1.506,-7.865]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.56,0.649],[4.64,6.64,0.58],[7.54,9.55,0.58],[10.45,12.45,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.09,
    sill: true,
    ledge: 4.08,
    top: {"center":3.12,"width":5.16,"peak":16.24,"eave":12.94,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.562,6.394],[-1.507,7.88]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.52,0.65],[4.6,6.59,0.58],[7.49,9.47,0.58],[10.37,12.35,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-95-amsterdam",
  name: "Reguliersdwarsstraat 95 (Amsterdam)",
  description: "Reguliersdwarsstraat 95 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01705/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
