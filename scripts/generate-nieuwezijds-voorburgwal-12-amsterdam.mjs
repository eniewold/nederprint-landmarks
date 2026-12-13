// Nieuwezijds Voorburgwal 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180293",
  origin: [121474.69,487825.09],
  groundHeight: 43.579,
  groundSamplePoints: [[2.101,3.173],[4.502,1.623],[-0.299,4.722],[2.671,4.055]],
  groundNapM: 0.589,
  parts: [
  {
    vertices: [
      [6.171,-1.077,-0.55],
      [2.431,-5.307,-0.55],
      [-6.03,1.775,-0.55],
      [-3.431,5.123,-0.55],
      [-4.507,3.736,-0.55],
      [4.524,-2.938,-0.55],
      [-3.431,5.123,9.591],
      [-4.507,3.736,11.831],
      [2.431,-5.307,7.334],
      [4.524,-2.938,11.827],
      [6.171,-1.077,8.665],
      [-6.03,1.775,8.289],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [0,10,5],
      [9,5,10],
      [11,4,2],
      [4,11,7],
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
    line: [[2.43,-5.291],[6.17,-1.061]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.42,0.606],[4.5,6.09,0.58],[6.99,8.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.93,
    sill: true,
    ledge: 3.66,
    top: {"center":2.82,"width":4.57,"peak":14.4,"eave":8.78,"form":"hals","depth":0.17},
  },
  {
    line: [[6.17,-1.061],[-3.432,5.138]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.36,0.554],[4.44,6.17,0.554],[7.07,8.8,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-12-amsterdam",
  name: "Nieuwezijds Voorburgwal 12 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00583/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
