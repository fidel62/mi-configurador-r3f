import React, { useMemo } from 'react'
import { useGLTF, CubeCamera, MeshRefractionMaterial } from '@react-three/drei'
import { useLoader } from '@react-three/fiber'
import { RGBELoader } from 'three-stdlib'
import * as THREE from 'three'
import { PathText } from './PathText'
import { data } from '../data'

// --- ICONOS LATERALES ---
function SideIcon({ iconName, side, material }) {
  const { nodes } = useGLTF('/graphs.glb')
  const targetNode = nodes[iconName]
  const transform = data[`${side}_graph`]

  if (!transform || !targetNode) return null

  const fixedRotation = [
    transform.rotation[0], 
    transform.rotation[1], 
    -transform.rotation[2] 
  ]

  return (
    <mesh 
      geometry={targetNode.geometry}
      material={material} 
      position={transform.position}
      rotation={fixedRotation}
      scale={transform.scale}
    />
  )
}

// --- COMPONENTE PRINCIPAL ---
export function Ring({ 
  gemColor, 
  metalColor, 
  textLeft, 
  textRight, 
  textTop1, 
  textTop2, 
  textInside, 
  graphLeft, 
  graphRight, 
  ...props 
}) {
  
  // 1. CARGAMOS TODO DESDE UN SOLO ARCHIVO (Anillo + Guías)
  const { nodes } = useGLTF('/ring.glb')

  // Debug: Para asegurarnos de que las guías están ahí
  // console.log("NODOS DISPONIBLES:", Object.keys(nodes)) 

  const texture = useLoader(RGBELoader, 'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_09_1k.hdr')

  const metalMaterial = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial()
    mat.color.set(metalColor)
    mat.roughness = 0.2
    mat.metalness = 1.0
    return mat
  }, [metalColor])

  const blackMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({ color: '#000000', roughness: 0.6 })
  }, [])

  return (
    <group {...props} dispose={null}>
      
      {/* Estructura del Anillo */}
      {nodes.body && <mesh castShadow receiveShadow geometry={nodes.body.geometry} material={metalMaterial} />}
      {nodes.black && <mesh geometry={nodes.black.geometry} material={blackMaterial} />}

      {/* Diamante */}
      {nodes.core && (
        <CubeCamera resolution={256} frames={1} envMap={texture}>
          {(texture) => (
            <mesh geometry={nodes.core.geometry} castShadow>
               <MeshRefractionMaterial 
                  envMap={texture} 
                  color={gemColor} 
                  bounces={3} 
                  ior={2.42} 
                  fresnel={1} 
                  aberrationStrength={0.01} 
                  envMapIntensity={5} 
                  fastChroma={true} 
                  toneMapped={false}
               />
            </mesh>
          )}
        </CubeCamera>
      )}

      {/* --- TEXTOS SOBRE GUÍAS --- */}
      {/* CORRECCIÓN: Usamos 'nodes' en lugar de 'guideNodes' */}

      {/* TOP FRONTAL (Texto 2) */}
      <PathText 
        text={textTop2} 
        guideNode={nodes.guide_top} 
        material={metalMaterial}
        // Ajustes Top:
        pathOffset={0.0} 
        fontSize={0.8}
        letterSpacing={0.05}
        textRotation={[Math.PI / 4, 0, 0]} // Inclinación bisel
      />

      {/* TOP TRASERO (Texto 1) */}
      <PathText 
        text={textTop1} 
        guideNode={nodes.guide_top} 
        material={metalMaterial}
        flip={true}
        // Ajustes Top Trasero:
        pathOffset={0.5} 
        fontSize={0.8}
        letterSpacing={0.05}
        textRotation={[Math.PI / 4, 0, 0]}
      />

      {/* LADO IZQUIERDO */}
      <PathText 
        text={textLeft} 
        guideNode={nodes.guide_left} 
        material={metalMaterial}
        
        reverse={true}  // <--- ¡AÑADE ESTO!
        
        pathOffset={0.5} 
        fontSize={2.5}       
        letterSpacing={0.15} 
        textRotation={[0, Math.PI / 2, 0]} 
      />

      {/* LADO DERECHO */}
      <PathText 
        text={textRight} 
        guideNode={nodes.guide_right} 
        material={metalMaterial}
        pathOffset={0.5} 
        fontSize={1.5}       
        letterSpacing={0.12} 
        textRotation={[0, Math.PI / 2, 0]} 
      />
      

      {/* Iconos */}
      <SideIcon iconName={graphLeft} side="left" material={metalMaterial} />
      <SideIcon iconName={graphRight} side="right" material={metalMaterial} />

    </group>
  )
}

useGLTF.preload('/ring.glb')
useGLTF.preload('/graphs.glb')