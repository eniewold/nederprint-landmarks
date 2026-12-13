// Pand 12177829 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012177829",
  origin: [121568.14,486930.72],
  groundHeight: 43.556,
  groundSamplePoints: [[-0.837,-2.665],[0.934,-3.049],[-2.608,-2.28],[-1.06,-3.691]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [2.988,-2.125,-0.55],
      [-4.096,-0.586,-0.55],
      [-3.525,2.105,-0.55],
      [-0.614,1.483,-0.55],
      [-0.6,1.552,-0.55],
      [4.485,0.437,-0.55],
      [-4.096,-0.586,11.621],
      [2.988,-2.125,11.602],
      [-0.6,1.552,15.683],
      [-0.614,1.483,15.582],
      [4.485,0.437,15.655],
      [-3.525,2.105,15.574],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,7],
      [7,0,5],
      [2,11,3],
      [9,3,11],
      [6,2,1],
      [2,6,11],
      [9,6,7],
      [9,10,8],
      [6,9,11],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.485,0.437],[-3.525,2.105]],
    bays: 3,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,3,0.8],[5.22,7.96,0.67,3,0],[8.98,11.31,0.67,3,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-4.096,-0.586],[2.988,-2.125]],
    bays: 2,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,2,0.8],[5.22,7.96,0.67,2,0],[8.98,11.31,0.67,2,0]],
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
  slug: "pand-12177829-amsterdam",
  name: "Pand 12177829 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
