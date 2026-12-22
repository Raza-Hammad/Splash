import React, { useMemo } from 'react';
import * as THREE from 'three';
import { SHOP } from '../data/shopLayout';
import {
  createAwningTexture,
  createBackWallMuralTexture,
  createSignageTexture,
  createTerrazzoFloorTextures,
  createWoodTexture,
} from './textures';

/** Helper for clean track light bars mounted on ceiling or walls */
export const TrackLightBar: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
  spots?: number;
  aimDir?: [number, number, number];
}> = ({ position, rotation = [0, 0, 0], length = 3.2, spots = 3, aimDir = [0, -1, 0.3] }) => {
  const offsets = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < spots; i++) {
      const t = spots === 1 ? 0 : i / (spots - 1) - 0.5;
      arr.push(t * (length - 0.5));
    }
    return arr;
  }, [length, spots]);

  const headRot = useMemo(() => {
    const v = new THREE.Vector3(...aimDir).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), v);
    return new THREE.Euler().setFromQuaternion(q);
  }, [aimDir]);

  return (
    <group position={position} rotation={rotation}>
      {/* Mounting rail */}
      <mesh castShadow>
        <boxGeometry args={[length, 0.08, 0.12]} />
        <meshStandardMaterial color="#F2F1EE" roughness={0.35} metalness={0.2} />
      </mesh>
      {/* Spot heads */}
      {offsets.map((ox, i) => (
        <group key={i} position={[ox, -0.1, 0]} rotation={headRot}>
          <mesh castShadow>
            <cylinderGeometry args={[0.09, 0.11, 0.24, 14]} />
            <meshStandardMaterial color="#F6F5F2" roughness={0.35} metalness={0.25} />
          </mesh>
          {/* Warm LED lens */}
          <mesh position={[0, -0.122, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.085, 14]} />
            <meshStandardMaterial
              color="#FFF6DF"
              emissive="#FFE7B3"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Helper for subtle HVAC linear/louvered ceiling vent */
const HVACVent: React.FC<{ position: [number, number, number]; rotation?: [number, number, number] }> = ({
  position,
  rotation = [0, 0, 0],
}) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={[1.6, 0.06, 1.6]} />
      <meshStandardMaterial color="#ECEBE8" roughness={0.45} metalness={0.15} />
    </mesh>
    {[-0.5, -0.25, 0, 0.25, 0.5].map((z, idx) => (
      <mesh key={idx} position={[0, -0.032, z]}>
        <boxGeometry args={[1.32, 0.02, 0.08]} />
        <meshStandardMaterial color="#9CA3A8" roughness={0.5} metalness={0.4} />
      </mesh>
    ))}
  </group>
);

export const Architecture: React.FC = () => {
  const floorTex = useMemo(() => createTerrazzoFloorTextures(), []);
  const muralTex = useMemo(() => createBackWallMuralTexture(), []);
  const awningTex = useMemo(() => createAwningTexture(), []);
  const oakTex = useMemo(() => createWoodTexture('#C8A47A', '#A57E52'), []);

  const splashSignTex = useMemo(
    () =>
      createSignageTexture(
        [
          {
            text: 'SPLASH',
            colors: ['#26A5B3'],
            size: 165,
            y: 125,
          },
          {
            text: 'PRO-SHOP',
            colors: ['#F28B6B'],
            size: 100,
            y: 270,
          },
        ],
        1024,
        384
      ),
    []
  );

  const kidsSignTex = useMemo(
    () =>
      createSignageTexture(
        [
          {
            text: 'KIDS SWIM',
            colors: ['#F28C72', '#F2C95D', '#4EB2BB', '#EE96B0', '#69C2C6', '#F28C72', '#F2C95D', '#4EB2BB'],
            size: 148,
            y: 160,
          },
        ],
        1024,
        300
      ),
    []
  );

  const swimGearSignTex = useMemo(
    () =>
      createSignageTexture(
        [
          {
            text: 'SWIM GEAR',
            colors: ['#2FA7B4', '#2FA7B4', '#2FA7B4', '#2FA7B4', '#2FA7B4', '#F07F63', '#F07F63', '#F07F63', '#F07F63'],
            size: 132,
            y: 160,
          },
        ],
        1024,
        300
      ),
    []
  );

  const wallMatProps = { color: '#F3EFE8', roughness: 0.9, metalness: 0.0 };
  const trimMatProps = { color: '#E3DDD2', roughness: 0.72, metalness: 0.0 };
  const alumMatProps = { color: '#B4BABE', roughness: 0.28, metalness: 0.85 };
  const doorWhiteProps = { color: '#F7F5F1', roughness: 0.55, metalness: 0.02 };

  const H = SHOP.height;
  const WT = SHOP.wallThickness;
  const PT = SHOP.partThickness;

  // Recessed LED downlight positions across main retail floor + rooms
  const downlights: [number, number][] = [
    [-9.2, -7.2], // Fitting room
    [9.2, -7.2],  // Staff storage
    [-9.5, -1.0], // Kids swim
    [-9.5, 6.2],  // POS
    [-3.5, 4.8],  // Entry inside
    [3.5, 4.8],   // Near window
    [8.8, 1.5],   // Swim gear approach
    [0.0, 0.0],   // Center
    [-3.5, -2.5], // North-west aisle
    [3.5, -2.5],  // North-east aisle
  ];

  // Coastal oak wood-slat beams running lengthwise (North-South) across the central bay
  const slatXs = [-4.2, -3.3, -2.4, -1.5, -0.6, 0.3, 1.2, 2.1, 3.0, 3.9];

  return (
    <group name="architecture">
      {/* ==================== TERRAZZO FLOOR ==================== */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[SHOP.width, SHOP.depth]} />
        <meshStandardMaterial
          map={floorTex.map}
          roughnessMap={floorTex.roughnessMap}
          roughness={0.38}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle exterior sidewalk visible through closed entrance & storefront window */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 16]}>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial color="#DFDAD0" roughness={0.95} />
      </mesh>
      {/* Distant bright coastal sky backdrop outside the storefront */}
      <mesh position={[0, 6, 22]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[52, 24]} />
        <meshBasicMaterial color="#CFEAF4" />
      </mesh>
      {/* Soft distant beach/horizon band outside window */}
      <mesh position={[0, 0.8, 21.8]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[52, 3.6]} />
        <meshBasicMaterial color="#9BD0D9" />
      </mesh>

      {/* ==================== OUTER WALLS ==================== */}
      {/* North Wall (back) */}
      <mesh position={[0, H / 2, -SHOP.halfD - WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[SHOP.width + WT * 2, H, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>

      {/* Casual & Activewear Back Wall Pastel Wave Mural (between Fitting & Storage) */}
      <mesh position={[0, H / 2, -SHOP.halfD + 0.02]} receiveShadow>
        <planeGeometry args={[12.0, H]} />
        <meshStandardMaterial map={muralTex} roughness={0.86} metalness={0.0} />
      </mesh>

      {/* West Wall */}
      <mesh position={[-SHOP.halfW - WT / 2, H / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[WT, H, SHOP.depth]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>

      {/* East Wall */}
      <mesh position={[SHOP.halfW + WT / 2, H / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[WT, H, SHOP.depth]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>

      {/* South Wall (front) with cutouts for Entrance & Storefront Window */}
      {/* Left segment: x = -12.5 to -6.4 */}
      <mesh position={[-9.45, H / 2, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[6.1 + WT, H, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Header above Entrance: x = -6.4 to -1.8, y = 7.6 to 10 */}
      <mesh position={[-4.1, 8.8, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[4.6, 2.4, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Pillar between Entrance and Window: x = -1.8 to 0.8 */}
      <mesh position={[-0.5, H / 2, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[2.6, H, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Window knee wall (below sill): x = 0.8 to 11.4, y = 0 to 0.85 */}
      <mesh position={[6.1, 0.425, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[10.6, 0.85, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Window header: x = 0.8 to 11.4, y = 7.6 to 10 */}
      <mesh position={[6.1, 8.8, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[10.6, 2.4, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Right segment: x = 11.4 to 12.5 */}
      <mesh position={[11.95 + WT / 2, H / 2, SHOP.halfD + WT / 2]} receiveShadow castShadow>
        <boxGeometry args={[1.1 + WT, H, WT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>

      {/* Clean Baseboards */}
      <mesh position={[0, 0.2, -SHOP.halfD + 0.04]}>
        <boxGeometry args={[SHOP.width, 0.4, 0.06]} />
        <meshStandardMaterial {...trimMatProps} />
      </mesh>
      <mesh position={[-SHOP.halfW + 0.04, 0.2, 0]}>
        <boxGeometry args={[0.06, 0.4, SHOP.depth]} />
        <meshStandardMaterial {...trimMatProps} />
      </mesh>
      <mesh position={[SHOP.halfW - 0.04, 0.2, 0]}>
        <boxGeometry args={[0.06, 0.4, SHOP.depth]} />
        <meshStandardMaterial {...trimMatProps} />
      </mesh>

      {/* ==================== INTERIOR PARTITION WALLS ==================== */}
      {/* Fitting Room South Wall (faces Kids Swim) */}
      <mesh position={[-9.25, H / 2, SHOP.fitting.southZ]} receiveShadow castShadow>
        <boxGeometry args={[6.5, H, PT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Fitting Room East Wall (with WIDE OPEN doorway z = -7.5 to -4.85) */}
      <mesh position={[SHOP.fitting.eastX, H / 2, -8.75]} receiveShadow castShadow>
        <boxGeometry args={[PT, H, 2.5]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      <mesh position={[SHOP.fitting.eastX, H / 2, -4.675]} receiveShadow castShadow>
        <boxGeometry args={[PT, H, 0.35]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      <mesh position={[SHOP.fitting.eastX, 8.6, -6.175]} receiveShadow castShadow>
        <boxGeometry args={[PT, 2.8, 2.65]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Fitting Room Door Frame & Open White Door (swung open toward Casual wall) */}
      <group position={[SHOP.fitting.eastX + 0.12, 0, -4.92]}>
        {/* Hinge pivot — swung wide open into the shop so doorway is fully clear */}
        <group rotation={[0, -1.95, 0]}>
          <mesh position={[0, 3.55, -1.25]} castShadow receiveShadow>
            <boxGeometry args={[0.14, 7.05, 2.5]} />
            <meshStandardMaterial {...doorWhiteProps} />
          </mesh>
          {/* Silver lever handle */}
          <mesh position={[0.12, 3.1, -2.25]}>
            <boxGeometry args={[0.14, 0.08, 0.32]} />
            <meshStandardMaterial {...alumMatProps} />
          </mesh>
          <mesh position={[-0.12, 3.1, -2.25]}>
            <boxGeometry args={[0.14, 0.08, 0.32]} />
            <meshStandardMaterial {...alumMatProps} />
          </mesh>
        </group>
      </group>

      {/* Staff Storage West Wall */}
      <mesh position={[SHOP.storage.westX, H / 2, -7.25]} receiveShadow castShadow>
        <boxGeometry args={[PT, H, 5.5]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Staff Storage South Wall (with WIDE OPEN doorway x = 7.0 to 9.7) */}
      <mesh position={[6.5, H / 2, SHOP.storage.southZ]} receiveShadow castShadow>
        <boxGeometry args={[1.0, H, PT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      <mesh position={[11.1, H / 2, SHOP.storage.southZ]} receiveShadow castShadow>
        <boxGeometry args={[2.8, H, PT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      <mesh position={[8.35, 8.6, SHOP.storage.southZ]} receiveShadow castShadow>
        <boxGeometry args={[2.7, 2.8, PT]} />
        <meshStandardMaterial {...wallMatProps} />
      </mesh>
      {/* Staff Storage Open White Door (swung inward against west interior wall, fully clear!) */}
      <group position={[7.05, 0, SHOP.storage.southZ - 0.14]}>
        <group rotation={[0, 1.38, 0]}>
          <mesh position={[1.25, 3.55, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 7.05, 0.14]} />
            <meshStandardMaterial {...doorWhiteProps} />
          </mesh>
          {/* Silver lever handle */}
          <mesh position={[2.22, 3.1, 0.12]}>
            <boxGeometry args={[0.3, 0.08, 0.14]} />
            <meshStandardMaterial {...alumMatProps} />
          </mesh>
          <mesh position={[2.22, 3.1, -0.12]}>
            <boxGeometry args={[0.3, 0.08, 0.14]} />
            <meshStandardMaterial {...alumMatProps} />
          </mesh>
        </group>
      </group>

      {/* ==================== CLOSED MAIN ENTRANCE GLASS DOUBLE DOORS ==================== */}
      <group position={[-4.1, 0, SHOP.halfD + 0.14]}>
        {/* Outer brushed aluminum frame */}
        <mesh position={[-2.26, 3.8, 0]}>
          <boxGeometry args={[0.14, 7.6, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[2.26, 3.8, 0]}>
          <boxGeometry args={[0.14, 7.6, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[0, 7.53, 0]}>
          <boxGeometry args={[4.66, 0.16, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        {/* Center meeting stile */}
        <mesh position={[0, 3.76, 0]}>
          <boxGeometry args={[0.1, 7.45, 0.2]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        {/* Left & Right closed glass door panels */}
        {[-1.12, 1.12].map((dx, i) => (
          <group key={i} position={[dx, 0, 0]}>
            {/* Door perimeter aluminum rails */}
            <mesh position={[0, 0.18, 0]}>
              <boxGeometry args={[2.15, 0.36, 0.12]} />
              <meshStandardMaterial {...alumMatProps} />
            </mesh>
            <mesh position={[0, 7.36, 0]}>
              <boxGeometry args={[2.15, 0.22, 0.12]} />
              <meshStandardMaterial {...alumMatProps} />
            </mesh>
            {/* Glass pane */}
            <mesh position={[0, 3.8, 0]}>
              <boxGeometry args={[2.08, 6.95, 0.06]} />
              <meshPhysicalMaterial
                color="#DDF2F6"
                transparent
                opacity={0.28}
                roughness={0.05}
                metalness={0.1}
                reflectivity={0.9}
              />
            </mesh>
            {/* Horizontal interior/exterior pull bar handles */}
            <mesh position={[i === 0 ? 0.55 : -0.55, 3.35, -0.14]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.9, 12]} />
              <meshStandardMaterial {...alumMatProps} />
            </mesh>
            <mesh position={[i === 0 ? 0.55 : -0.55, 3.35, 0.14]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.9, 12]} />
              <meshStandardMaterial {...alumMatProps} />
            </mesh>
          </group>
        ))}

        {/* Striped Exterior Coastal Awning visible through & above the glass doors */}
        <group position={[0, 7.3, 1.3]} rotation={[0.42, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[5.2, 0.08, 2.7]} />
            <meshStandardMaterial map={awningTex} roughness={0.78} />
          </mesh>
        </group>
        {/* Front valance lip */}
        <mesh position={[0, 6.38, 2.52]}>
          <boxGeometry args={[5.2, 0.65, 0.08]} />
          <meshStandardMaterial map={awningTex} roughness={0.78} />
        </mesh>

        {/* Interior & Exterior "SPLASH PRO-SHOP" signage */}
        <mesh position={[0, 8.65, -0.35]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[4.4, 1.65]} />
          <meshStandardMaterial map={splashSignTex} transparent alphaTest={0.08} roughness={0.35} />
        </mesh>
        <mesh position={[0, 8.75, 0.45]}>
          <planeGeometry args={[4.6, 1.72]} />
          <meshStandardMaterial map={splashSignTex} transparent alphaTest={0.08} roughness={0.35} />
        </mesh>
      </group>

      {/* ==================== 3-PANE STOREFRONT GLASS DISPLAY WINDOW (SE) ==================== */}
      <group position={[6.1, 0, SHOP.halfD + 0.14]}>
        {/* Perimeter aluminum frame */}
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[10.65, 0.14, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[0, 7.56, 0]}>
          <boxGeometry args={[10.65, 0.16, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[-5.28, 4.22, 0]}>
          <boxGeometry args={[0.14, 6.8, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[5.28, 4.22, 0]}>
          <boxGeometry args={[0.14, 6.8, 0.28]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        {/* Two vertical grey mullions dividing into 3 panes */}
        <mesh position={[-1.76, 4.22, 0]}>
          <boxGeometry args={[0.13, 6.65, 0.24]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        <mesh position={[1.76, 4.22, 0]}>
          <boxGeometry args={[0.13, 6.65, 0.24]} />
          <meshStandardMaterial {...alumMatProps} />
        </mesh>
        {/* Glass Sheet */}
        <mesh position={[0, 4.22, 0]}>
          <boxGeometry args={[10.45, 6.62, 0.05]} />
          <meshPhysicalMaterial
            color="#E4F5F8"
            transparent
            opacity={0.22}
            roughness={0.04}
            metalness={0.08}
            reflectivity={0.95}
          />
        </mesh>
      </group>

      {/* ==================== 3D ZONE SIGNAGE ==================== */}
      {/* "KIDS SWIM" mounted on south face of Fitting Room wall above north-facing rack */}
      <group position={[-9.2, 6.45, SHOP.fitting.southZ + PT / 2 + 0.08]}>
        {/* Subtle white stand-off backing for 3D depth */}
        <mesh position={[0, 0, -0.025]}>
          <planeGeometry args={[4.4, 1.3]} />
          <meshStandardMaterial map={kidsSignTex} transparent alphaTest={0.1} color="#DCDCDC" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[4.4, 1.3]} />
          <meshStandardMaterial map={kidsSignTex} transparent alphaTest={0.1} roughness={0.28} />
        </mesh>
      </group>

      {/* "SWIM GEAR" mounted high on East wall */}
      <group position={[SHOP.halfW - 0.14, 6.75, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.025]}>
          <planeGeometry args={[4.9, 1.44]} />
          <meshStandardMaterial map={swimGearSignTex} transparent alphaTest={0.1} color="#DCDCDC" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[4.9, 1.44]} />
          <meshStandardMaterial map={swimGearSignTex} transparent alphaTest={0.1} roughness={0.28} />
        </mesh>
      </group>

      {/* ==================== REALISTIC ENCLOSED MODERN RETAIL CEILING ==================== */}
      <group name="ceiling">
        {/* Main bright white gypsum ceiling slab */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, 0]} receiveShadow>
          <planeGeometry args={[SHOP.width + 0.4, SHOP.depth + 0.4]} />
          <meshStandardMaterial color="#FAF9F6" roughness={0.92} metalness={0.0} />
        </mesh>

        {/* Recessed architectural cove perimeter soffits */}
        <mesh position={[0, H - 0.22, -SHOP.halfD + 0.65]}>
          <boxGeometry args={[SHOP.width, 0.44, 1.3]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.88} />
        </mesh>
        <mesh position={[0, H - 0.22, SHOP.halfD - 0.65]}>
          <boxGeometry args={[SHOP.width, 0.44, 1.3]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.88} />
        </mesh>
        <mesh position={[-SHOP.halfW + 0.65, H - 0.22, 0]}>
          <boxGeometry args={[1.3, 0.44, SHOP.depth - 2.6]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.88} />
        </mesh>
        <mesh position={[SHOP.halfW - 0.65, H - 0.22, 0]}>
          <boxGeometry args={[1.3, 0.44, SHOP.depth - 2.6]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.88} />
        </mesh>

        {/* Soft glowing warm cove LED trim strips inside the perimeter */}
        <mesh position={[0, H - 0.42, -SHOP.halfD + 1.32]}>
          <boxGeometry args={[SHOP.width - 2.6, 0.05, 0.06]} />
          <meshStandardMaterial color="#FFF4DC" emissive="#FFE5B0" emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
        <mesh position={[0, H - 0.42, SHOP.halfD - 1.32]}>
          <boxGeometry args={[SHOP.width - 2.6, 0.05, 0.06]} />
          <meshStandardMaterial color="#FFF4DC" emissive="#FFE5B0" emissiveIntensity={1.6} toneMapped={false} />
        </mesh>

        {/* Light coastal oak wood-slat accent beams running lengthwise (North–South) */}
        {slatXs.map((sx, idx) => (
          <mesh key={idx} position={[sx, H - 0.24, 0.2]} castShadow>
            <boxGeometry args={[0.24, 0.42, 13.5]} />
            <meshStandardMaterial map={oakTex} roughness={0.62} metalness={0.02} />
          </mesh>
        ))}

        {/* Recessed circular LED downlights */}
        {downlights.map(([lx, lz], i) => (
          <group key={i} position={[lx, H - 0.03, lz]}>
            {/* Trim ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.22, 0.31, 20]} />
              <meshStandardMaterial color="#E6E4E0" roughness={0.5} />
            </mesh>
            {/* Glowing diffuser */}
            <mesh position={[0, -0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.22, 20]} />
              <meshStandardMaterial
                color="#FFF9EB"
                emissive="#FFEAC2"
                emissiveIntensity={1.7}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Subtle HVAC louvered vents */}
        <HVACVent position={[-6.8, H - 0.04, 1.8]} />
        <HVACVent position={[7.0, H - 0.04, 4.2]} />

        {/* Overhead white track lighting bars matching all merchandise zones */}
        {/* Casual & Activewear Back Wall (3 bars matching 3D_Model.jpeg) */}
        <TrackLightBar position={[-3.6, 8.75, -8.5]} length={2.8} spots={3} aimDir={[0, -0.75, -0.65]} />
        <TrackLightBar position={[0.0, 8.75, -8.5]} length={2.8} spots={3} aimDir={[0, -0.75, -0.65]} />
        <TrackLightBar position={[3.6, 8.75, -8.5]} length={2.8} spots={3} aimDir={[0, -0.75, -0.65]} />

        {/* Kids Swim West Wall spotlights */}
        <TrackLightBar
          position={[-11.8, 7.6, -1.0]}
          rotation={[0, Math.PI / 2, 0]}
          length={5.2}
          spots={4}
          aimDir={[-0.55, -0.8, 0]}
        />

        {/* East Swim Gear Wall spotlights */}
        <TrackLightBar
          position={[11.6, 7.8, 1.4]}
          rotation={[0, Math.PI / 2, 0]}
          length={6.4}
          spots={4}
          aimDir={[0.55, -0.8, 0]}
        />

        {/* Central Island accent track */}
        <TrackLightBar position={[-0.35, 9.15, -0.25]} length={4.8} spots={4} aimDir={[0, -1, 0]} />

        {/* POS Reception accent track */}
        <TrackLightBar position={[-9.5, 9.15, 6.2]} length={3.2} spots={3} aimDir={[0, -1, 0]} />

        {/* Storefront window accent track */}
        <TrackLightBar position={[6.1, 9.15, 8.6]} length={7.2} spots={4} aimDir={[0, -0.92, 0.35]} />
      </group>
    </group>
  );
};
