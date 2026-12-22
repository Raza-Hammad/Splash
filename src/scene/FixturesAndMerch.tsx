import React, { useMemo } from 'react';
import { SHOP } from '../data/shopLayout';
import {
  createCardboardTexture,
  createGraphicTeeTexture,
  createPOSScreenTexture,
  createSlatwallTexture,
  createSwimRingSwirlTexture,
  createWoodTexture,
} from './textures';

/** Reusable wooden hanger + hanging garment silhouette */
const HangingGarment: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  color: string;
  length?: number;
  width?: number;
  thickness?: number;
  woodMatColor?: string;
}> = ({
  position,
  rotationY = 0,
  color,
  length = 1.65,
  width = 0.85,
  thickness = 0.09,
  woodMatColor = '#C49A6C',
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Chrome hook */}
    <mesh position={[0, 0.08, 0]}>
      <torusGeometry args={[0.06, 0.012, 8, 12, Math.PI * 1.4]} />
      <meshStandardMaterial color="#CFD5D8" roughness={0.2} metalness={0.9} />
    </mesh>
    {/* Wooden hanger shoulders */}
    <mesh position={[0, -0.05, 0]}>
      <boxGeometry args={[width * 0.88, 0.05, 0.04]} />
      <meshStandardMaterial color={woodMatColor} roughness={0.65} />
    </mesh>
    {/* Garment body */}
    <mesh position={[0, -0.1 - length / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, length, thickness]} />
      <meshStandardMaterial color={color} roughness={0.86} metalness={0.0} />
    </mesh>
  </group>
);

/** Reusable chrome wall-mounted clothing rail */
const ChromeWallRail: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  length: number;
  depth?: number;
}> = ({ position, rotationY = 0, length, depth = 0.9 }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Horizontal bar */}
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.045, 0.045, length, 14]} />
      <meshStandardMaterial color="#C9CFD3" roughness={0.22} metalness={0.9} />
    </mesh>
    {/* Left & right wall brackets */}
    {[-length / 2 + 0.12, length / 2 - 0.12].map((bx, i) => (
      <group key={i} position={[bx, 0, -depth / 2]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, depth, 10]} />
          <meshStandardMaterial color="#C9CFD3" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, -depth / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 12]} />
          <meshStandardMaterial color="#B8BFC4" roughness={0.25} metalness={0.88} />
        </mesh>
      </group>
    ))}
  </group>
);

/** Reusable torso mannequin with graphic tee */
const TorsoMannequin: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  teeTexture: THREE.Texture;
  sleeveColor: string;
}> = ({ position, rotationY = 0, teeTexture, sleeveColor }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Round stand base */}
    <mesh position={[0, 0.04, 0]}>
      <cylinderGeometry args={[0.36, 0.38, 0.06, 20]} />
      <meshStandardMaterial color="#E6E4E0" roughness={0.35} metalness={0.2} />
    </mesh>
    <mesh position={[0, 0.35, 0]}>
      <cylinderGeometry args={[0.045, 0.045, 0.6, 12]} />
      <meshStandardMaterial color="#C9CFD3" roughness={0.2} metalness={0.9} />
    </mesh>
    {/* Torso wearing graphic tee */}
    <mesh position={[0, 1.25, 0]} castShadow>
      <boxGeometry args={[0.88, 1.22, 0.42]} />
      <meshStandardMaterial map={teeTexture} roughness={0.85} />
    </mesh>
    {/* Shoulders / short sleeves */}
    <mesh position={[-0.56, 1.62, 0]} rotation={[0, 0, 0.45]} castShadow>
      <boxGeometry args={[0.36, 0.48, 0.38]} />
      <meshStandardMaterial color={sleeveColor} roughness={0.85} />
    </mesh>
    <mesh position={[0.56, 1.62, 0]} rotation={[0, 0, -0.45]} castShadow>
      <boxGeometry args={[0.36, 0.48, 0.38]} />
      <meshStandardMaterial color={sleeveColor} roughness={0.85} />
    </mesh>
    {/* Neck cap */}
    <mesh position={[0, 1.98, 0]}>
      <cylinderGeometry args={[0.14, 0.16, 0.28, 16]} />
      <meshStandardMaterial color="#E7E5E2" roughness={0.5} />
    </mesh>
  </group>
);

import type * as THREE from 'three';

export const FixturesAndMerch: React.FC = () => {
  const oakTex = useMemo(() => createWoodTexture('#C8A47A', '#A57E52'), []);
  const cardboardTex = useMemo(() => createCardboardTexture(), []);
  const slatwallTex = useMemo(() => createSlatwallTexture(), []);
  const ringSwirlTex = useMemo(() => createSwimRingSwirlTexture(), []);
  const posScreenTex = useMemo(() => createPOSScreenTexture(), []);

  const whiteTeeTex = useMemo(
    () => createGraphicTeeTexture('#F7F6F2', '#49B1BA', '#F08C70', 'SPLASH'),
    []
  );
  const mintTeeTex = useMemo(
    () => createGraphicTeeTexture('#DFE6E4', '#2F9AA6', '#EE967A', 'COASTAL'),
    []
  );
  const greyTeeTex = useMemo(
    () => createGraphicTeeTexture('#B4BABE', '#F09172', '#49AEB8', 'SURF CLUB'),
    []
  );

  const counterTopMat = { color: '#F7F5F1', roughness: 0.28, metalness: 0.04 };
  const tealCabinetMat = { color: '#27919E', roughness: 0.42, metalness: 0.05 };
  const chromeMat = { color: '#CBD1D5', roughness: 0.22, metalness: 0.9 };

  // Kids swim colors matching reference
  const kidsWestPalette = [
    '#F08498', '#68BFC8', '#F2C95D', '#EE7B62', '#3D88B8', '#8F78C8',
    '#F7A9B8', '#46B39D', '#F28E49', '#2E6FA3', '#E86C88', '#66C7B5',
    '#F4CE65', '#4295CA', '#EE8B6D', '#5FB5B8',
  ];
  const kidsNorthPalette = [
    '#52B5BC', '#F29CA8', '#2F6F8F', '#F4C962', '#EE7F68', '#7CC6B8',
    '#F06F7A', '#4199C9', '#E68BA4', '#3E869E', '#F2AE5C', '#5AB6C2',
  ];

  // Tracksuits & pants palette (Casual wall left)
  const tracksuitPalette = ['#1D2E47', '#F4F3F0', '#2E5B88', '#EE8D96', '#3395A3', '#1E2836', '#468AB5'];
  // Swim shorts palette (Casual wall right)
  const shortsTopRow = ['#4BB3BD', '#29486E', '#20262E'];
  const shortsBotRow = ['#EE7C58', '#8D959C', '#2D7D9E'];

  return (
    <group name="fixtures-and-merchandise">
      {/* =====================================================================
          1. POS CHECKOUT & RECEPTION (SOUTH-WEST)
          ===================================================================== */}
      <group name="pos-reception-zone">
        {/* West Arm of U-counter */}
        <mesh position={[-11.15, 1.45, 6.8]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 2.9, 5.6]} />
          <meshStandardMaterial {...tealCabinetMat} />
        </mesh>
        <mesh position={[-11.15, 2.98, 6.8]} castShadow receiveShadow>
          <boxGeometry args={[1.82, 0.16, 5.75]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>

        {/* North Arm of U-counter */}
        <mesh position={[-9.55, 1.45, 4.7]} castShadow receiveShadow>
          <boxGeometry args={[4.85, 2.9, 1.55]} />
          <meshStandardMaterial {...tealCabinetMat} />
        </mesh>
        <mesh position={[-9.55, 2.98, 4.7]} castShadow receiveShadow>
          <boxGeometry args={[5.0, 0.16, 1.72]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>

        {/* East Arm of U-counter */}
        <mesh position={[-7.95, 1.45, 7.2]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 2.9, 4.8]} />
          <meshStandardMaterial {...tealCabinetMat} />
        </mesh>
        <mesh position={[-7.95, 2.98, 7.2]} castShadow receiveShadow>
          <boxGeometry args={[1.62, 0.16, 4.96]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>

        {/* Silver cabinet handles along interior U */}
        {[5.6, 6.8, 8.0].map((z, i) => (
          <mesh key={i} position={[-10.28, 2.2, z]}>
            <boxGeometry args={[0.06, 0.45, 0.06]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
        ))}

        {/* Recessed stainless-steel rental sanitization sink/basin (north-east corner of counter) */}
        <group position={[-8.1, 3.06, 4.7]}>
          <mesh>
            <boxGeometry args={[1.15, 0.05, 0.92]} />
            <meshStandardMaterial color="#CFD4D7" roughness={0.22} metalness={0.88} />
          </mesh>
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[0.92, 0.04, 0.68]} />
            <meshStandardMaterial color="#6D777E" roughness={0.35} metalness={0.82} />
          </mesh>
          {/* Faucet */}
          <mesh position={[0, 0.28, -0.34]}>
            <cylinderGeometry args={[0.035, 0.04, 0.52, 10]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
          <mesh position={[0, 0.52, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.34, 10]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
        </group>

        {/* Primary POS Touchscreen Terminal + Receipt Printer (North arm) */}
        <group position={[-10.05, 3.06, 4.7]} rotation={[0, -0.15, 0]}>
          {/* Stand base */}
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.85, 0.16, 0.62]} />
            <meshStandardMaterial color="#23282D" roughness={0.45} metalness={0.3} />
          </mesh>
          {/* Screen */}
          <mesh position={[0, 0.62, -0.05]} rotation={[-0.22, 0, 0]} castShadow>
            <boxGeometry args={[0.96, 0.62, 0.08]} />
            <meshStandardMaterial color="#1B2025" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.62, -0.005]} rotation={[-0.22, 0, 0]}>
            <planeGeometry args={[0.88, 0.54]} />
            <meshStandardMaterial map={posScreenTex} emissiveMap={posScreenTex} emissive="#FFFFFF" emissiveIntensity={0.45} />
          </mesh>
          {/* Receipt printer */}
          <mesh position={[0.72, 0.16, 0.06]} castShadow>
            <boxGeometry args={[0.38, 0.32, 0.42]} />
            <meshStandardMaterial color="#262B30" roughness={0.42} />
          </mesh>
          <mesh position={[0.72, 0.33, 0.06]}>
            <boxGeometry args={[0.24, 0.04, 0.12]} />
            <meshStandardMaterial color="#F7F7F5" roughness={0.8} />
          </mesh>
        </group>

        {/* Secondary Checkout Terminal & Card Reader (East arm facing inward/east) */}
        <group position={[-7.95, 3.06, 6.75]} rotation={[0, Math.PI / 2, 0]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.88, 0.56, 0.07]} />
            <meshStandardMaterial color="#1E2328" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.04, 0.06, 0.48, 10]} />
            <meshStandardMaterial color="#2B3035" roughness={0.4} />
          </mesh>
          {/* Keyboard */}
          <mesh position={[0, 0.04, 0.42]}>
            <boxGeometry args={[0.72, 0.04, 0.28]} />
            <meshStandardMaterial color="#262A2F" roughness={0.5} />
          </mesh>
        </group>
        {/* Card reader */}
        <mesh position={[-7.75, 3.16, 8.0]} rotation={[0.25, 0.4, 0]} castShadow>
          <boxGeometry args={[0.26, 0.12, 0.42]} />
          <meshStandardMaterial color="#22262A" roughness={0.4} />
        </mesh>

        {/* Neatly stacked pastel folded towels on south-west counter */}
        <group position={[-11.15, 3.06, 8.45]}>
          {['#2CA1AE', '#F2C95D', '#F3947E', '#97D0D3', '#F5E7C6', '#F49DB2'].map((col, idx) => (
            <mesh key={idx} position={[0, 0.1 + idx * 0.18, (idx % 2) * 0.02]} castShadow>
              <boxGeometry args={[1.15, 0.16, 0.85]} />
              <meshStandardMaterial color={col} roughness={0.92} />
            </mesh>
          ))}
        </group>

        {/* Black Swivel Office Chair inside the U-shaped desk */}
        <group position={[-9.45, 0, 6.85]} rotation={[0, -0.9, 0]}>
          {/* 5-star caster base */}
          {[0, 1, 2, 3, 4].map((k) => (
            <mesh
              key={k}
              position={[Math.cos((k * Math.PI * 2) / 5) * 0.38, 0.16, Math.sin((k * Math.PI * 2) / 5) * 0.38]}
              rotation={[0, -(k * Math.PI * 2) / 5, 0]}
            >
              <boxGeometry args={[0.78, 0.07, 0.09]} />
              <meshStandardMaterial color="#2C3136" roughness={0.4} metalness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 1.32, 12]} />
            <meshStandardMaterial color="#30363C" roughness={0.35} metalness={0.6} />
          </mesh>
          {/* Seat cushion */}
          <mesh position={[0, 1.56, 0]} castShadow>
            <cylinderGeometry args={[0.62, 0.6, 0.18, 18]} />
            <meshStandardMaterial color="#3A4046" roughness={0.85} />
          </mesh>
          {/* Curved backrest */}
          <mesh position={[0, 2.35, -0.52]} rotation={[0.12, 0, 0]} castShadow>
            <boxGeometry args={[1.12, 1.05, 0.16]} />
            <meshStandardMaterial color="#3A4046" roughness={0.85} />
          </mesh>
        </group>
      </group>

      {/* =====================================================================
          2. KIDS SWIMWEAR & RENTAL RACKS (WEST & NORTH-WEST)
          ===================================================================== */}
      <group name="kids-swim-zone">
        {/* West Wall Rail (upper & lower sections) */}
        <ChromeWallRail position={[-11.55, 5.1, -1.0]} rotationY={Math.PI / 2} length={6.4} depth={0.95} />
        {kidsWestPalette.map((col, i) => (
          <HangingGarment
            key={i}
            position={[-11.55, 5.02, -3.9 + i * 0.37]}
            rotationY={0}
            color={col}
            length={i % 3 === 0 ? 1.55 : 1.32}
            width={0.78}
            thickness={0.08}
          />
        ))}

        {/* North-Facing Rail under "KIDS SWIM" sign */}
        <ChromeWallRail position={[-9.1, 5.0, -3.65]} length={4.0} depth={0.85} />
        {kidsNorthPalette.map((col, i) => (
          <HangingGarment
            key={i}
            position={[-10.8 + i * 0.31, 4.92, -3.65]}
            rotationY={Math.PI / 2}
            color={col}
            length={i % 2 === 0 ? 1.48 : 1.24}
            width={0.76}
            thickness={0.08}
          />
        ))}
      </group>

      {/* =====================================================================
          3. SPACIOUS FITTING ROOM (NORTH-WEST — DOOR OPEN)
          ===================================================================== */}
      <group name="fitting-room-zone">
        {/* Tall wood-framed mirror on North wall */}
        <group position={[-10.0, 3.6, -9.84]}>
          <mesh castShadow>
            <boxGeometry args={[2.1, 6.2, 0.14]} />
            <meshStandardMaterial map={oakTex} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <planeGeometry args={[1.76, 5.84]} />
            <meshStandardMaterial color="#D9E4E6" roughness={0.04} metalness={0.95} />
          </mesh>
        </group>

        {/* Small wooden stool/bench tucked left-front */}
        <group position={[-11.4, 0, -9.1]}>
          <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.25, 0.16, 1.0]} />
            <meshStandardMaterial map={oakTex} roughness={0.62} />
          </mesh>
          {[-0.5, 0.5].map((lx) =>
            [-0.36, 0.36].map((lz) => (
              <mesh key={`${lx}-${lz}`} position={[lx, 0.75, lz]} castShadow>
                <boxGeometry args={[0.12, 1.5, 0.12]} />
                <meshStandardMaterial map={oakTex} roughness={0.62} />
              </mesh>
            ))
          )}
        </group>

        {/* 4 wooden wall hooks on North wall to the right of the mirror */}
        <group position={[-7.55, 5.2, -9.86]}>
          <mesh>
            <boxGeometry args={[2.0, 0.28, 0.1]} />
            <meshStandardMaterial map={oakTex} roughness={0.55} />
          </mesh>
          {[-0.72, -0.24, 0.24, 0.72].map((hx, i) => (
            <mesh key={i} position={[hx, 0, 0.14]} rotation={[Math.PI / 2.3, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.24, 10]} />
              <meshStandardMaterial color="#A88258" roughness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Tufted teal bench along south-east interior of fitting room */}
        <group position={[-7.45, 0, -5.25]}>
          <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.25, 0.48, 0.92]} />
            <meshStandardMaterial color="#2E949E" roughness={0.82} />
          </mesh>
          {/* Tuft buttons */}
          {[-0.7, 0, 0.7].map((bx, i) => (
            <mesh key={i} position={[bx, 1.5, 0]}>
              <sphereGeometry args={[0.045, 10, 10]} />
              <meshStandardMaterial color="#1E6B74" roughness={0.8} />
            </mesh>
          ))}
          {[-0.95, 0.95].map((lx) =>
            [-0.32, 0.32].map((lz) => (
              <mesh key={`${lx}-${lz}`} position={[lx, 0.52, lz]} castShadow>
                <cylinderGeometry args={[0.07, 0.055, 1.04, 10]} />
                <meshStandardMaterial map={oakTex} roughness={0.6} />
              </mesh>
            ))
          )}
        </group>
      </group>

      {/* =====================================================================
          4. CASUAL & ACTIVEWEAR WALL (NORTH CENTER)
          ===================================================================== */}
      <group name="casual-activewear-zone">
        {/* LEFT: Tracksuits / Jackets */}
        <ChromeWallRail position={[-3.6, 5.85, -9.1]} length={3.2} depth={0.9} />
        {tracksuitPalette.map((col, i) => (
          <HangingGarment
            key={i}
            position={[-4.85 + i * 0.41, 5.75, -9.1]}
            rotationY={Math.PI / 2}
            color={col}
            length={i >= 5 ? 2.55 : 2.1}
            width={0.92}
            thickness={0.11}
          />
        ))}

        {/* CENTER: 2 Face-out Graphic T-shirts */}
        <ChromeWallRail position={[0.0, 5.85, -9.1]} length={3.0} depth={0.9} />
        <group position={[-0.78, 4.7, -9.05]}>
          <mesh position={[0, 1.15, 0]}>
            <torusGeometry args={[0.07, 0.015, 8, 12, Math.PI * 1.4]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.28, 1.85, 0.09]} />
            <meshStandardMaterial map={mintTeeTex} roughness={0.88} />
          </mesh>
        </group>
        <group position={[0.82, 4.7, -9.05]}>
          <mesh position={[0, 1.15, 0]}>
            <torusGeometry args={[0.07, 0.015, 8, 12, Math.PI * 1.4]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.28, 1.85, 0.09]} />
            <meshStandardMaterial map={whiteTeeTex} roughness={0.88} />
          </mesh>
        </group>

        {/* RIGHT: 2 Tiered Rows of Colorful Swim Shorts */}
        <ChromeWallRail position={[3.6, 6.2, -9.1]} length={3.3} depth={0.9} />
        <ChromeWallRail position={[3.6, 4.15, -9.1]} length={3.3} depth={0.9} />
        {shortsTopRow.map((col, i) => (
          <group key={i} position={[2.5 + i * 1.1, 5.38, -9.05]}>
            <mesh position={[-0.22, -0.08, 0]} castShadow>
              <boxGeometry args={[0.42, 1.25, 0.1]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
            <mesh position={[0.22, -0.08, 0]} castShadow>
              <boxGeometry args={[0.42, 1.25, 0.1]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
            <mesh position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[0.86, 0.34, 0.11]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
          </group>
        ))}
        {shortsBotRow.map((col, i) => (
          <group key={i} position={[2.5 + i * 1.1, 3.35, -9.05]}>
            <mesh position={[-0.22, -0.08, 0]} castShadow>
              <boxGeometry args={[0.42, 1.25, 0.1]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
            <mesh position={[0.22, -0.08, 0]} castShadow>
              <boxGeometry args={[0.42, 1.25, 0.1]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
            <mesh position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[0.86, 0.34, 0.11]} />
              <meshStandardMaterial color={col} roughness={0.86} />
            </mesh>
          </group>
        ))}
      </group>

      {/* =====================================================================
          5. STAFF STORAGE / INVENTORY CLOSET (NORTH-EAST — DOOR OPEN)
          ===================================================================== */}
      <group name="staff-storage-zone">
        {/* Two tall chrome wire shelving units against north wall */}
        {[7.75, 10.65].map((sx, unitIdx) => (
          <group key={unitIdx} position={[sx, 0, -9.0]}>
            {/* 4 Chrome vertical corner posts */}
            {[-1.25, 1.25].map((px) =>
              [-0.65, 0.65].map((pz) => (
                <mesh key={`${px}-${pz}`} position={[px, 3.6, pz]}>
                  <cylinderGeometry args={[0.045, 0.045, 7.2, 8]} />
                  <meshStandardMaterial {...chromeMat} />
                </mesh>
              ))
            )}
            {/* 4 horizontal wire shelves */}
            {[1.2, 3.0, 4.8, 6.4].map((sy, sIdx) => (
              <mesh key={sIdx} position={[0, sy, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.6, 0.07, 1.4]} />
                <meshStandardMaterial color="#B7BDC1" roughness={0.35} metalness={0.75} />
              </mesh>
            ))}

            {/* Stocked brown cardboard boxes & white/grey inventory bins */}
            <mesh position={[-0.65, 7.05, 0]} castShadow>
              <boxGeometry args={[1.05, 1.15, 0.95]} />
              <meshStandardMaterial map={cardboardTex} roughness={0.88} />
            </mesh>
            <mesh position={[0.62, 6.95, 0]} castShadow>
              <boxGeometry args={[1.0, 0.95, 0.95]} />
              <meshStandardMaterial map={cardboardTex} roughness={0.88} />
            </mesh>
            <mesh position={[-0.62, 5.25, 0]} castShadow>
              <boxGeometry args={[1.02, 0.82, 0.9]} />
              <meshStandardMaterial color={unitIdx === 0 ? '#EAE7E1' : '#B8BEC2'} roughness={0.55} />
            </mesh>
            <mesh position={[0.62, 5.38, 0]} castShadow>
              <boxGeometry args={[0.98, 1.05, 0.9]} />
              <meshStandardMaterial map={cardboardTex} roughness={0.88} />
            </mesh>
            <mesh position={[-0.6, 3.42, 0]} castShadow>
              <boxGeometry args={[1.0, 0.78, 0.9]} />
              <meshStandardMaterial color="#DFE2E4" roughness={0.5} />
            </mesh>
            <mesh position={[0.62, 3.42, 0]} castShadow>
              <boxGeometry args={[1.0, 0.78, 0.9]} />
              <meshStandardMaterial color="#C8CFD3" roughness={0.5} />
            </mesh>
            <mesh position={[0, 1.78, 0]} castShadow>
              <boxGeometry args={[1.8, 1.05, 0.95]} />
              <meshStandardMaterial map={cardboardTex} roughness={0.88} />
            </mesh>
          </group>
        ))}
      </group>

      {/* =====================================================================
          6. SWIM ACCESSORIES & GEAR WALL (EAST WALL)
          ===================================================================== */}
      <group name="swim-gear-zone">
        {/* White slatwall backing panel */}
        <mesh position={[SHOP.halfW - 0.08, 3.6, 1.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[10.4, 5.8]} />
          <meshStandardMaterial map={slatwallTex} roughness={0.78} />
        </mesh>

        {/* Top row: hanging goggles & colorful silicone swim caps */}
        {[-2.8, -2.0, -1.2, -0.4, 0.4, 1.2, 2.0, 2.8].map((gz, i) => (
          <group key={i} position={[SHOP.halfW - 0.42, 5.2, gz]}>
            <mesh castShadow>
              <boxGeometry args={[0.22, 0.62, 0.46]} />
              <meshStandardMaterial
                color={['#36A2AE', '#F28E70', '#F4CA5E', '#57B89A', '#E8859E', '#3E86B8'][i % 6]}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[-0.12, 0.08, -0.09]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.09, 0.025, 8, 12]} />
              <meshStandardMaterial color="#2C3840" roughness={0.3} />
            </mesh>
            <mesh position={[-0.12, 0.08, 0.09]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.09, 0.025, 8, 12]} />
              <meshStandardMaterial color="#2C3840" roughness={0.3} />
            </mesh>
          </group>
        ))}

        {/* Middle section: colorful foam kickboards */}
        {[
          { z: -2.0, col: '#F2CA55' },
          { z: -1.1, col: '#EF85A0' },
          { z: -0.2, col: '#3FA4BA' },
          { z: 0.7, col: '#F08862' },
          { z: 1.6, col: '#69C2C6' },
          { z: 2.5, col: '#E8D15C' },
        ].map((kb, i) => (
          <mesh key={i} position={[SHOP.halfW - 0.48, 3.35, kb.z]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.18, 1.48, 0.78]} />
            <meshStandardMaterial color={kb.col} roughness={0.78} />
          </mesh>
        ))}

        {/* Orange inflatable arm floaties */}
        {[3.6, 4.35, 5.1].map((fz, i) => (
          <group key={i} position={[SHOP.halfW - 0.52, 3.15, fz]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.26, 0.28, 0.52, 12]} />
              <meshStandardMaterial color="#F28540" roughness={0.32} />
            </mesh>
          </group>
        ))}

        {/* Lower wall: large colorful inflatable swim rings/tubes */}
        <group position={[SHOP.halfW - 0.72, 1.35, 3.7]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow>
            <torusGeometry args={[1.0, 0.38, 18, 32]} />
            <meshStandardMaterial color="#F4C749" roughness={0.22} />
          </mesh>
        </group>
        <group position={[SHOP.halfW - 0.85, 1.42, 4.9]} rotation={[0.12, Math.PI / 2 - 0.15, 0]}>
          <mesh castShadow>
            <torusGeometry args={[1.02, 0.38, 18, 32]} />
            <meshStandardMaterial color="#F28540" roughness={0.22} />
          </mesh>
        </group>
        <group position={[SHOP.halfW - 0.9, 1.15, 5.85]} rotation={[0.15, Math.PI / 2 - 0.22, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.96, 0.36, 18, 32]} />
            <meshStandardMaterial map={ringSwirlTex} roughness={0.22} />
          </mesh>
        </group>
        <group position={[SHOP.halfW - 0.72, 1.08, 6.65]} rotation={[0, Math.PI / 2 - 0.1, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.92, 0.34, 18, 32]} />
            <meshStandardMaterial color="#4BB6C4" roughness={0.22} />
          </mesh>
        </group>
      </group>

      {/* =====================================================================
          7. STOREFRONT GLASS DISPLAY WINDOW PLINTH & BASKETS (SOUTH-EAST)
          ===================================================================== */}
      <group name="storefront-display">
        {/* Teal plinth base + coral top deck */}
        <mesh position={[6.05, 0.72, 8.85]} castShadow receiveShadow>
          <boxGeometry args={[10.1, 1.44, 1.68]} />
          <meshStandardMaterial color="#2792A0" roughness={0.45} />
        </mesh>
        <mesh position={[6.05, 1.5, 8.85]} castShadow receiveShadow>
          <boxGeometry args={[10.22, 0.14, 1.78]} />
          <meshStandardMaterial color="#EE9780" roughness={0.48} />
        </mesh>

        {/* Left wide-brim straw sun hat on stand */}
        <group position={[2.2, 1.57, 8.85]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 1.1, 10]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.82, 0.88, 0.07, 22]} />
            <meshStandardMaterial color="#DEC395" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.28, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.44, 0.32, 18]} />
            <meshStandardMaterial color="#DEC395" roughness={0.9} />
          </mesh>
        </group>

        {/* Blue dry bag */}
        <mesh position={[3.85, 2.22, 8.85]} castShadow>
          <cylinderGeometry args={[0.34, 0.38, 1.3, 16]} />
          <meshStandardMaterial color="#3B93BE" roughness={0.42} />
        </mesh>
        {/* Yellow dry bag */}
        <mesh position={[4.85, 2.02, 8.95]} castShadow>
          <cylinderGeometry args={[0.28, 0.32, 0.9, 16]} />
          <meshStandardMaterial color="#F2CC52" roughness={0.42} />
        </mesh>

        {/* Window Torso Mannequin in white graphic tee */}
        <TorsoMannequin
          position={[6.15, 1.57, 8.8]}
          rotationY={Math.PI}
          teeTexture={whiteTeeTex}
          sleeveColor="#F7F6F2"
        />

        {/* Second straw sun hat on stand */}
        <group position={[7.55, 1.57, 8.85]}>
          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.96, 10]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
          <mesh position={[0, 0.96, 0]} castShadow>
            <cylinderGeometry args={[0.72, 0.78, 0.07, 22]} />
            <meshStandardMaterial color="#D8BA8B" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.12, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.38, 0.28, 18]} />
            <meshStandardMaterial color="#D8BA8B" roughness={0.9} />
          </mesh>
        </group>

        {/* Blue/white & beige canvas tote bags */}
        <mesh position={[8.9, 1.98, 8.9]} castShadow>
          <boxGeometry args={[0.92, 0.82, 0.42]} />
          <meshStandardMaterial color="#F5F3EE" roughness={0.88} />
        </mesh>
        <mesh position={[8.9, 1.72, 8.9]}>
          <boxGeometry args={[0.94, 0.28, 0.44]} />
          <meshStandardMaterial color="#3A8CB8" roughness={0.85} />
        </mesh>
        <mesh position={[10.0, 2.08, 8.75]} rotation={[0, -0.25, 0]} castShadow>
          <boxGeometry args={[1.0, 1.0, 0.45]} />
          <meshStandardMaterial color="#DFD2BC" roughness={0.88} />
        </mesh>

        {/* Metal wire shopping basket stack just left of window */}
        <group position={[-0.52, 0, 8.78]}>
          {[0, 0.32, 0.64, 0.96].map((by, i) => (
            <mesh key={i} position={[0, 0.45 + by * 0.45, 0]} castShadow>
              <boxGeometry args={[1.18, 0.42, 0.88]} />
              <meshStandardMaterial color="#8B9398" roughness={0.35} metalness={0.82} wireframe={i > 0} />
            </mesh>
          ))}
        </group>
      </group>

      {/* =====================================================================
          8. CENTRAL ISLAND DISPLAY TABLE (CENTER — 4'-0" CLEARANCE ALL SIDES)
          ===================================================================== */}
      <group name="central-island-zone" position={[SHOP.island.x, 0, SHOP.island.z]}>
        {/* 4 White square corner legs */}
        {[-2.35, 2.35].map((lx) =>
          [-1.35, 1.35].map((lz) => (
            <mesh key={`${lx}-${lz}`} position={[lx, 1.02, lz]} castShadow receiveShadow>
              <boxGeometry args={[0.2, 2.04, 0.2]} />
              <meshStandardMaterial {...counterTopMat} />
            </mesh>
          ))
        )}
        {/* Bottom shelf */}
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.85, 0.14, 2.85]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>
        {/* Middle tier */}
        <mesh position={[0, 1.88, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.0, 0.16, 3.0]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>
        {/* Raised Top Tier (rear half) */}
        <mesh position={[0, 2.75, -0.58]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 0.16, 1.65]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>
        <mesh position={[0, 2.32, -0.58]} castShadow>
          <boxGeometry args={[4.2, 0.72, 1.35]} />
          <meshStandardMaterial {...counterTopMat} />
        </mesh>

        {/* TOP TIER: 3 rows of colorful water bottles (left) */}
        {['#2F9CA9', '#F08568', '#F2CB57', '#2B4C72'].map((col, cIdx) =>
          [-0.95, -0.55, -0.18].map((bz, rIdx) => (
            <group key={`${cIdx}-${rIdx}`} position={[-1.95 + cIdx * 0.36, 2.83, bz]}>
              <mesh position={[0, 0.36, 0]} castShadow>
                <cylinderGeometry args={[0.13, 0.13, 0.72, 12]} />
                <meshStandardMaterial color={col} roughness={0.28} metalness={0.35} />
              </mesh>
              <mesh position={[0, 0.76, 0]}>
                <cylinderGeometry args={[0.09, 0.11, 0.12, 10]} />
                <meshStandardMaterial color="#1E2428" roughness={0.4} />
              </mesh>
            </group>
          ))
        )}

        {/* TOP TIER: Folded striped shirts/towels (center) */}
        {['#4BB1BA', '#EAE6DF', '#F3A189', '#77C7CD'].map((col, idx) => (
          <mesh key={idx} position={[-0.08, 2.91 + idx * 0.13, -0.55]} castShadow>
            <boxGeometry args={[1.05, 0.12, 0.92]} />
            <meshStandardMaterial color={col} roughness={0.88} />
          </mesh>
        ))}

        {/* TOP TIER: Torso mannequin in grey graphic tee (right) */}
        <TorsoMannequin
          position={[1.42, 2.83, -0.58]}
          rotationY={0}
          teeTexture={greyTeeTex}
          sleeveColor="#B4BABE"
        />

        {/* MIDDLE TIER: Flip-flops (left) & baseball caps (right) */}
        {[
          { x: -1.78, col: '#2D4E74' },
          { x: -1.32, col: '#2D4E74' },
          { x: -0.78, col: '#9DA5AA' },
          { x: -0.32, col: '#9DA5AA' },
        ].map((ff, i) => (
          <mesh key={i} position={[ff.x, 1.99, 0.72]} castShadow>
            <boxGeometry args={[0.32, 0.08, 0.78]} />
            <meshStandardMaterial color={ff.col} roughness={0.78} />
          </mesh>
        ))}
        {/* Blue & Coral baseball caps */}
        {[
          { x: 0.45, col: '#568BB6' },
          { x: 1.25, col: '#EE7E62' },
          { x: 1.92, col: '#3B658E' },
        ].map((cap, i) => (
          <group key={i} position={[cap.x, 2.02, 0.7]}>
            <mesh castShadow>
              <sphereGeometry args={[0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color={cap.col} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.02, 0.28]} rotation={[0.1, 0, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.04, 14]} />
              <meshStandardMaterial color={cap.col} roughness={0.85} />
            </mesh>
          </group>
        ))}

        {/* BOTTOM SHELF: Folded navy towels + colorful sandals */}
        <mesh position={[-1.7, 0.78, 0.85]} castShadow>
          <boxGeometry args={[1.1, 0.36, 0.88]} />
          <meshStandardMaterial color="#345674" roughness={0.9} />
        </mesh>
        {['#F08C70', '#F08C70', '#70C1BA', '#70C1BA', '#2B4C72', '#2B4C72'].map((col, i) => (
          <mesh key={i} position={[-0.55 + i * 0.48, 0.65, 0.88]} castShadow>
            <boxGeometry args={[0.34, 0.14, 0.78]} />
            <meshStandardMaterial color={col} roughness={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
