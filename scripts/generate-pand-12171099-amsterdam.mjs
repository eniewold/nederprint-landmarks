// Pand 12171099 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012171099",
  origin: [121549.17,486693.89],
  groundHeight: 43.421,
  groundSamplePoints: [[0.207,-2.229],[-0.286,-2.274],[0.699,-2.183],[0.304,-3.274]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [0.904,0.984,-0.55],
      [1.068,-0.788,-0.55],
      [-0.902,-0.972,-0.55],
      [-1.066,0.8,-0.55],
      [-0.902,-0.972,2.208],
      [1.068,-0.788,2.189],
      [-1.066,0.8,2.289],
      [0.904,0.984,2.269],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12171099-amsterdam", "Pand 12171099 (Amsterdam)", "Pand 12171099 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
