// Pand 12182420 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182420",
  origin: [121795.06,486103.09],
  groundHeight: 43.845,
  groundSamplePoints: [[4.454,0.784],[3.653,3.675],[5.256,-2.108],[5.466,1.064]],
  groundNapM: 0.855,
  parts: [
  {
    vertices: [
      [-4.713,4.47,-0.55],
      [1.55,6.207,-0.55],
      [4.757,-5.358,-0.55],
      [2.349,-6.026,-0.55],
      [1.947,-4.581,-0.55],
      [-1.907,-5.65,-0.55],
      [1.55,6.207,2.019],
      [-4.713,4.47,2.023],
      [-1.907,-5.65,2.025],
      [1.947,-4.581,2.022],
      [2.349,-6.026,2.023],
      [4.757,-5.358,2.021],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,4],
      [5,9,8],
      [9,4,3],
      [3,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182420-amsterdam", "Pand 12182420 (Amsterdam)", "Pand 12182420 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
