// Pand 12180209 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180209",
  origin: [121521.83,486940.75],
  groundHeight: 43.886,
  groundSamplePoints: [[1.336,2.42],[1.556,3.447],[0.587,2.581],[0.806,3.607]],
  groundNapM: 0.896,
  parts: [
  {
    vertices: [
      [-1.199,1.57,-0.55],
      [1.8,0.928,-0.55],
      [1.265,-1.595,-0.55],
      [-1.855,-0.932,-0.55],
      [1.178,-1.578,-0.55],
      [-1.824,-0.815,-0.55],
      [1.8,0.928,15.168],
      [-1.199,1.57,14.879],
      [-1.824,-0.815,17.18],
      [-1.824,-0.815,11.496],
      [-1.855,-0.932,17.16],
      [1.265,-1.595,11.635],
      [1.178,-1.578,11.626],
      [1.178,-1.578,17.143],
      [1.216,-1.413,17.171],
      [1.216,-1.413,11.857],
    ],
    faces: [
      [4,1,2],
      [5,4,3],
      [1,4,0],
      [0,4,5],
      [0,7,1],
      [6,1,7],
      [9,5,3],
      [9,10,8],
      [10,9,3],
      [9,0,5],
      [0,9,7],
      [1,6,11],
      [11,2,1],
      [12,3,4],
      [12,13,10],
      [3,12,10],
      [12,4,2],
      [2,11,12],
      [9,8,15],
      [14,15,8],
      [15,14,13],
      [13,12,15],
      [8,10,13],
      [13,14,8],
      [15,12,11],
      [15,7,9],
      [15,11,6],
      [7,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.855,-0.932],[1.265,-1.595]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[1.8,0.928],[-1.199,1.57]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
];

// Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12180209-amsterdam",
  name: "Pand 12180209 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
