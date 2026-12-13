// Eerste Egelantiersdwarsstraat 56–58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173705",
  origin: [120736.15,487794.33],
  groundHeight: 43.432,
  groundSamplePoints: [[3.667,1.273],[4.295,-0.509],[3.04,3.055],[4.658,1.622]],
  groundNapM: 0.442,
  parts: [
  {
    vertices: [
      [-1.198,-4.367,-0.55],
      [-3.604,2.775,-0.55],
      [1.14,4.395,-0.55],
      [3.649,-2.734,-0.55],
      [-2.169,3.266,-0.55],
      [-1.195,3.598,-0.55],
      [1.277,-3.533,-0.55],
      [0.2,-3.896,-0.55],
      [1.14,4.395,11.525],
      [-1.195,3.598,15.76],
      [-3.604,2.775,13.075],
      [-1.198,-4.367,13.14],
      [0.2,-3.896,15.752],
      [-2.169,3.266,15.762],
      [3.649,-2.734,11.451],
      [1.277,-3.533,15.75],
    ],
    faces: [
      [7,1,4],
      [6,2,3],
      [1,7,0],
      [2,6,5],
      [6,7,4],
      [5,6,4],
      [5,9,8],
      [8,2,5],
      [10,1,0],
      [0,11,10],
      [11,0,7],
      [7,12,11],
      [1,10,4],
      [13,4,10],
      [2,8,14],
      [14,3,2],
      [4,13,9],
      [9,5,4],
      [15,7,6],
      [7,15,12],
      [14,6,3],
      [6,14,15],
      [12,13,10],
      [10,11,12],
      [9,13,15],
      [12,15,13],
      [8,9,14],
      [15,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.649,-2.74],[1.139,4.389]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.578],[4.4,6.23,0.578],[7.13,8.97,0.578],[9.87,11.7,0.578]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.34,
    sill: true,
    ledge: 3.84,
  },
  {
    line: [[1.139,4.389],[-3.605,2.769]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.6,0.545],[4.68,6.72,0.545],[7.62,9.65,0.545],[10.55,12.59,0.545]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-5658-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 56–58 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 56–58 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track32_Sphere_00090/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
