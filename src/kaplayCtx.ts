//ESVersion:6
import kaplay from "kaplay";
const k = kaplay({ // creates context for kaplay + initilize canvas
    width: 256, // ht + wt = nintendo resolution
    height: 224,
    letterbox: true, // scales to match device used
    touchToMouse: true, // phonic touch -> mouse clicks
    scale: 4,
    pixelDensity: devicePixelRatio, // global var in browser called here
    debug: true, // set to false in prod + !F1 is debug mode
    background: [0, 0, 0],
    global: false,
});

export default k;