import React, { useLayoutEffect, useState } from 'react'
import { Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

const FONT_URL = '/fonts/helvetiker_regular.typeface.json'

export function PathText({ 
  text, 
  guideNode, 
  material, 
  flip = false,       // Flip = Girar letras 180º (para leer desde atrás)
  reverse = false,    // Reverse = Cambiar orden de escritura (Izquierda <-> Derecha)
  fontSize = 0.8,
  letterSpacing = 0.05,
  pathOffset = 0.5,
  textRotation = [0, 0, 0] 
}) {
  const [curve, setCurve] = useState(null)

  useLayoutEffect(() => {
    if (!guideNode || !guideNode.geometry) return
    guideNode.updateMatrixWorld(true)
    
    const positions = guideNode.geometry.attributes.position.array
    const rawPoints = []

    for (let i = 0; i < positions.length; i += 3) {
      const v = new THREE.Vector3(positions[i], positions[i+1], positions[i+2])
      v.applyMatrix4(guideNode.matrixWorld)
      rawPoints.push(v)
    }

    const cleanPoints = []
    if (rawPoints.length > 0) {
      cleanPoints.push(rawPoints[0])
      for (let i = 1; i < rawPoints.length; i++) {
        if (cleanPoints[cleanPoints.length - 1].distanceTo(rawPoints[i]) > 0.02) {
          cleanPoints.push(rawPoints[i])
        }
      }
    }

    if (cleanPoints.length > 1) {
      const isClosed = cleanPoints[0].distanceTo(cleanPoints[cleanPoints.length - 1]) < 0.1
      setCurve(new THREE.CatmullRomCurve3(cleanPoints, isClosed))
    }
  }, [guideNode])

  if (!curve) return null
  const chars = (text || "").split('')

  return (
    <group>
      {chars.map((char, i) => {
        const centerOffset = i - ((chars.length - 1) / 2)
        const step = centerOffset * letterSpacing
        
        // --- AQUÍ ESTÁ EL CAMBIO ---
        // Si 'reverse' es true, invertimos la dirección del paso.
        // Si 'flip' es true (para textos traseros), también solemos querer invertir el paso.
        // Esta lógica combina ambos para que sea intuitivo.
        const direction = reverse ? -1 : 1
        
        // Para textos con 'flip' (traseros), la lógica natural suele ser inversa también.
        // Si esto te lía, usa solo 'direction' y juega con true/false en Ring.jsx
        let t = pathOffset + (step * direction)
        
        if (flip) {
             // Si volteamos el texto, normalmente queremos invertir el orden también
             t = pathOffset - (step * direction)
        }

        if (curve.closed) {
            if (t < 0) t += 1
            if (t > 1) t -= 1
        } else {
            if (t < 0 || t > 1) return null
        }
        
        const position = curve.getPointAt(t)
        
        const tangent = curve.getTangentAt(t).normalize()
        const dummy = new THREE.Object3D()
        dummy.position.copy(position)
        dummy.lookAt(position.clone().add(tangent))

        const zFlip = flip ? Math.PI : 0

        return (
          <group key={i} position={position} quaternion={dummy.quaternion}>
             <group rotation={[
                 textRotation[0], 
                 textRotation[1] + (flip ? Math.PI : 0), 
                 textRotation[2]
             ]}> 
                <Center top>
                  <Text3D
                    font={FONT_URL}
                    size={fontSize}
                    height={0.15}
                    curveSegments={12}
                    bevelEnabled
                    bevelThickness={0.02}
                    bevelSize={0.01}
                    bevelSegments={3}
                    material={material}
                  >
                    {char}
                  </Text3D>
                </Center>
             </group>
          </group>
        )
      })}
    </group>
  )
}