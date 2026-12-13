// Binnen Bantammerstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171757",
  origin: [121950.21,487442.41],
  groundHeight: 44.78,
  groundSamplePoints: [[-3.932,-4.435],[-3.187,-5.09],[-4.677,-3.78],[-4.625,-5.224]],
  groundNapM: 1.79,
  parts: [
  {
    vertices: [
      [1.36,4.613,-0.55],
      [4.649,2.254,-0.55],
      [-1.551,-4.728,-0.55],
      [-4.532,-2.107,-0.55],
      [1.934,4.201,-0.55],
      [4.186,2.586,-0.55],
      [-3.002,-3.452,-0.55],
      [4.649,2.254,12.46],
      [4.186,2.586,13.16],
      [-1.551,-4.728,12.599],
      [-3.002,-3.452,14.977],
      [1.934,4.201,13.153],
      [1.36,4.613,12.252],
      [1.791,1.982,14.914],
      [1.791,1.982,14.899],
      [1.791,1.982,14.896],
      [-4.532,-2.107,12.365],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [6,5,2],
      [3,4,6],
      [5,6,4],
      [5,8,7],
      [7,1,5],
      [1,7,2],
      [9,2,7],
      [9,6,2],
      [6,9,10],
      [0,12,4],
      [11,4,12],
      [4,11,5],
      [8,5,11],
      [14,15,11],
      [11,13,14],
      [14,8,15],
      [12,0,3],
      [3,16,12],
      [16,3,6],
      [6,10,16],
      [13,10,14],
      [8,11,15],
      [12,16,13],
      [13,11,12],
      [10,13,16],
      [7,8,14],
      [10,9,14],
      [7,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.65,2.25],[1.36,4.609]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.61,0.58],[7.51,9.5,0.58],[10.4,12.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.02,
    sill: true,
    ledge: 4.06,
  },
  {
    line: [[-4.531,-2.111],[-1.55,-4.731]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.59,0.72],[4.67,6.7,0.58],[7.6,9.62,0.58],[10.52,12.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-8-amsterdam",
  name: "Binnen Bantammerstraat 8 (Amsterdam)",
  description: "Binnen Bantammerstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
