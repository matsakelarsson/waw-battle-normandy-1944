[out:json][timeout:300];
// The coastline and the water: the sea's edge, rivers, canals, streams with names, lakes, wetland, beaches and tidal flats. bbox S,W,N,E: the relief's frame.
(
  way["natural"="coastline"](48.88,-1.96,49.84,0.40);
  way["waterway"~"^(river|canal)$"](48.88,-1.96,49.84,0.40);
  way["waterway"~"^(stream|drain)$"]["name"](48.88,-1.96,49.84,0.40);
  way["natural"="water"](48.88,-1.96,49.84,0.40);
  relation["natural"="water"](48.88,-1.96,49.84,0.40);
  way["natural"~"^(wetland|beach|sand|cliff|shoal)$"](48.88,-1.96,49.84,0.40);
  relation["natural"~"^(wetland|beach)$"](48.88,-1.96,49.84,0.40);
  way["wetland"="tidalflat"](48.88,-1.96,49.84,0.40);
  node["natural"~"^(peak|cape)$"]["name"](48.88,-1.96,49.84,0.40);
  way["lock"="yes"](48.88,-1.96,49.84,0.40); node["waterway"="lock_gate"](48.88,-1.96,49.84,0.40);
);
out geom;
