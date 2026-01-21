import React from 'react'
import { Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

const FONT_URL = '/fonts/helvetiker_regular.typeface.json'

// --- COMPONENTE 1: TEXTO CIRCULAR (PARA EL TOP) ---
function CircularText({ text, radius, height, angleStart = 0, angleRange = Math.PI, material, flip = false }) {
  const chars = text.split('')
  // Calculamos cuánto ángulo ocupa cada letra
  const step = angleRange / (chars.length) 
  // Offset para centrar el texto en el arco
  const startAngle = angleStart - (angleRange / 2) + (step / 2)

  return (
    <group position={[0, height, 0]}>
      {chars.map((char, i) => {
        // Calculamos el ángulo actual
        const angle = startAngle + (i * step)
        
        // Matemáticas de Círculo: X = sin, Z = cos
        const x = radius * Math.sin(angle)
        const z = radius * Math.cos(angle)

        // Rotación para que la letra mire hacia afuera
        // Si es la parte trasera (flip), ajustamos la rotación
        const rotY = angle + (flip ? Math.PI : 0)
        
        // Rotación base para tumbar la letra sobre el anillo
        const rotX = -Math.PI / 2 

        return (
          <group 
            key={i} 
            position={[x, 0, z]} 
            rotation={[rotX, rotY, 0]}
          >
            <Center top>
              <Text3D
                font={FONT_URL}
                size={0.65}      // Tamaño de letra
                height={0.1}     // Grosor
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
        )
      })}
    </group>
  )
}

// --- COMPONENTE 2: TEXTO LATERAL (LEFT/RIGHT) ---
function SideText({ text, position, rotation, material }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Centramos todo el bloque de texto */}
      <Center top> 
        <Text3D
          font={FONT_URL}
          size={0.8}
          height={0.1}
          letterSpacing={0.1} // Separación entre letras
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.03}
          bevelSize={0.01}
          bevelSegments={3}
          material={material}
        >
          {text}
        </Text3D>
      </Center>
    </group>
  )
}

// --- COMPONENTE PRINCIPAL QUE GESTIONA TODO ---
export function Engraving({ 
  textLeft, 
  textRight, 
  textTop1, 
  textTop2, 
  textInside, 
  material 
}) {
  
  // CONFIGURACIÓN DE POSICIONES (Ajusta estos números mirando tu pantalla)
  
  // 1. TOP: Radio y Altura del bisel negro
  const TOP_RADIUS = 7.2  
  const TOP_HEIGHT = 15.15

  // 2. LADOS: Posición manual aproximada
  const LEFT_POS = [-10.5, 9.5, 0]
  const LEFT_ROT = [0, 0, Math.PI / 6] // Inclinado 30 grados

  const RIGHT_POS = [10.5, 9.5, 0]
  const RIGHT_ROT = [0, 0, -Math.PI / 6] // Inclinado -30 grados

  // Material Negro para Inside
  const blackMat = new THREE.MeshStandardMaterial({ color: 'black' })

  return (
    <group>
      {/* --- TOP FRONTAL (TEXTO 1) --- */}
      {/* angleStart=0 es el frente (Z positivo) */}
      <CircularText 
        text={textTop2 || ""} 
        radius={TOP_RADIUS} 
        height={TOP_HEIGHT} 
        angleStart={0} 
        angleRange={Math.PI / 1.5} // Qué tan abierto es el arco
        material={material} 
      />

      {/* --- TOP TRASERO (TEXTO 2) --- */}
      {/* angleStart=Math.PI es atrás. Usamos flip=true para que se lea bien */}
      <CircularText 
        text={textTop1 || ""} 
        radius={TOP_RADIUS} 
        height={TOP_HEIGHT} 
        angleStart={Math.PI} 
        angleRange={Math.PI / 1.5}
        material={material} 
        flip={true} // Importante para que no salga al revés
      />

      {/* --- LADO IZQUIERDO --- */}
      {/* Rotamos 90 grados en Y para que mire al lado */}
      <group rotation={[0, Math.PI / 2, 0]}> 
         <SideText 
            text={textLeft} 
            position={LEFT_POS} 
            rotation={LEFT_ROT} 
            material={material} 
         />
      </group>

      {/* --- LADO DERECHO --- */}
      <group rotation={[0, -Math.PI / 2, 0]}>
         <SideText 
            text={textRight} 
            position={RIGHT_POS} 
            rotation={RIGHT_ROT} 
            material={material} 
         />
      </group>

      {/* --- INSIDE (Opcional, misma lógica circular pero radio menor) --- */}
      {/* Inside suele ser invertido en Y y radio negativo o flip */}
       <group scale={[1, -1, 1]} position={[0, -11, 0]}>
          <CircularText 
            text={textInside || ""} 
            radius={8.5} // Radio interior aproximado
            height={0} 
            angleStart={Math.PI} // Empezar abajo
            angleRange={Math.PI}
            material={blackMat}
            flip={true}
          />
       </group>

    </group>
  )
}