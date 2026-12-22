---
title: Make numbered callout sheets
section: how-to
order: 5
description: Place native callout circles and keep numbering reproducible for printed worksheets.
---

## Supply codes in lesson order

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { layoutCallouts, calloutFaults } from "@johnmorrisdotca/chizu";
const spots=layoutCallouts(WORLD,{codes:["JP","CA","GB"],numbering:"given",polish:false});
console.log(spots.map(spot=>[spot.code,spot.number]),calloutFaults(spots.map(spot=>({x:spot.circle[0],y:spot.circle[1],hx:spot.start[0],hy:spot.start[1]})),spots[0]?.radius??0));
```

`numbering:"given"` follows the supplied codes, so places outside the window can leave gaps in the numbering. `west-to-east` numbers the visible places by their drawn starting points. Keep the same map, window, code order and layout options when reusing an answer sheet.

## Preview and final output

The polishing pass searches for a better layout and can take longer than a live preview. Choose `polish:true` when preparing the final sheet. Circles can overlap or cover land when the map is crowded. Reduce the selected set or enlarge the window to give them more space.

The [README examples](../../README.md#number-twenty-places-for-a-printed-sheet--印刷用に20か所へ番号を付ける) and preserved [framing guide](../framing-a-map.md) explain the native geometry. The SVG output can carry its style for printing or saving.
