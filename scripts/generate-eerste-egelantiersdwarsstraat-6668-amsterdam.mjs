// Eerste Egelantiersdwarsstraat 66–68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173625",
  origin: [120739.02,487779.57],
  groundHeight: 43.352,
  groundSamplePoints: [[-5.699,-2.082],[-5.259,-3.289],[-6.139,-0.875],[-6.686,-2.441]],
  groundNapM: 0.362,
  parts: [
  {
    vertices: [
      [-5.31,0.802,-0.55],
      [3.562,4.038,-0.55],
      [5.321,-0.793,-0.55],
      [-3.549,-4.026,-0.55],
      [-4.448,-1.562,-0.55],
      [2.37,3.603,-0.55],
      [4.415,1.693,-0.55],
      [2.37,3.603,9.352],
      [-5.31,0.802,9.358],
      [3.562,4.038,11.423],
      [2.37,3.603,11.361],
      [3.783,1.461,12.419],
      [3.783,1.461,11.376],
      [3.3,2.193,11.371],
      [4.415,1.693,12.416],
      [4.415,1.693,11.409],
      [-4.448,-1.562,12.45],
      [-3.549,-4.026,9.144],
      [5.321,-0.793,9.082],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [0,8,7],
      [7,5,0],
      [7,10,9],
      [1,5,7],
      [7,9,1],
      [12,13,11],
      [10,7,13],
      [12,11,15],
      [14,15,11],
      [1,9,15],
      [15,6,1],
      [17,4,3],
      [4,17,16],
      [18,3,2],
      [3,18,17],
      [8,0,4],
      [4,16,8],
      [15,14,18],
      [2,6,18],
      [15,18,6],
      [13,12,15],
      [9,10,13],
      [13,15,9],
      [13,7,16],
      [16,11,13],
      [8,16,7],
      [18,14,11],
      [11,16,17],
      [17,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.32,-0.801],[3.56,4.03]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.01,0.559],[5.09,7.08,0.559],[7.98,9.97,0.559]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.33,
    sill: true,
    ledge: 4.25,
  },
  {
    line: [[-5.311,0.795],[-3.551,-4.034]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.58,0.559],[4.66,6.54,0.559],[7.44,9.32,0.559]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-6668-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 66–68 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 66–68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01232/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
