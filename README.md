# Compass Polariscope (G1667)

A 2D physics puzzle built with HTML5 Canvas and plain JavaScript. No build step: open `index.html`.
 
## Goal 
Survey every transparent bridge, then reach the harbor before the declination storm arrives.
  
## Controls
| Action | Input |  
|---|---| 
| Move | WASD / arrow keys |   
| Rotate cross-filters | Q / E or mouse wheel |  
| Dash | Shift or Space |
| Swap battery cells | X | 
| Pause / restart | P / R |
| Pick level | 1 / 2 |
| Start / continue | Enter or click |

## Mechanics
- **Photoelasticity (simplified):** brightness = sin²(2 × (filter angle − stress axis)). Hold above 92% to scan.
- **Dual battery:** the active cell powers the dash, the other powers the scope.
- **Lose:** the storm reaches your rig or an unsurveyed bridge, or both cells empty.
- **Level 1:** one guided lane. **Level 2:** two lanes, six bridges, faster storm, shifting declination.

## Test
`node tests/playthrough.js`
