import React, { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei'
import { Ring } from './components/Ring'
import './styles.css' 

// Mapa de colores de gemas (12 Meses)
const GEM_COLORS = [
  "#8B0000", // Jan - Garnet
  "#9966CC", // Feb - Amethyst
  "#7FFFD4", // Mar - Aquamarine
  "#ffffff", // Apr - Diamond
  "#50C878", // May - Emerald
  "#E6E6FA", // Jun - Lavender (Aprox)
  "#E0115F", // Jul - Ruby
  "#B4C424", // Aug - Peridot
  "#0F52BA", // Sep - Sapphire
  "#ff69b4", // Oct - Tourmaline
  "#FFC87C", // Nov - Citrine
  "#00BFFF", // Dec - Blue Topaz
]

// Mapa de colores de metal
const METAL_COLORS = {
  gold: "#FFD700",
  silver: "#C0C0C0",
  rose: "#B76E79",
  cad: "#FF0000", // Color rojo técnico
  wax: "#0000FF"  // Color cera azul
}

export default function App() {
  // ESTADOS DEL FORMULARIO
  const [gemIndex, setGemIndex] = useState(3) // Empieza en Abril (Diamond)
  const [metalType, setMetalType] = useState('silver')
  
  const [textTop1, setTextTop1] = useState('MIAMI')
  const [textTop2, setTextTop2] = useState('HIGHSCHOOL')
  const [textLeft, setTextLeft] = useState('2021')
  const [textRight, setTextRight] = useState('FAMILY')
  const [textInside, setTextInside] = useState('NEW BEGINNINGS')

  const [graphLeft, setGraphLeft] = useState('soccer_ball')
  const [graphRight, setGraphRight] = useState('graduate')

  return (
    <div className="container-fluid p-0" style={{ height: '100vh', overflow: 'hidden' }}>
      
      {/* HEADER */}
      <div className="jumbotron py-4 mb-0">
        <h1 className="text-center">CLASSRING CONFIGURATOR</h1>
      </div>

      <div className="row h-100">
        
        {/* COLUMNA IZQUIERDA: VISOR 3D */}
        <div className="col-sm-5 bg-light position-relative" style={{ height: '80vh' }}>
          <Canvas shadows camera={{ position: [-5, 2, 5], fov: 45 }}>
            <color attach="background" args={['#ffffff']} />
            
            <Suspense fallback={null}>
              <group position={[0, -0.5, 0]}>
                <Ring 
                  gemColor={GEM_COLORS[gemIndex]}
                  metalColor={METAL_COLORS[metalType]}
                  
                  // Pasamos los textos al anillo
                  // NOTA: Tendrás que actualizar tu Ring.jsx para aceptar todos estos props
                  textTop1={textTop1}
                  textTop2={textTop2}
                  textLeft={textLeft}
                  textRight={textRight}
                  textInside={textInside}
                  
                  graphLeft={graphLeft}
                  graphRight={graphRight}
                />
              </group>

              {/* Iluminación de Estudio */}
              <ambientLight intensity={1.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
              <Environment files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_09_1k.hdr" />
              <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Suspense>

            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.5} />
          </Canvas>
          
          <div style={{position: 'absolute', bottom: 10, left: 10, fontSize: '0.8rem', color: '#999'}}>
            Drag to rotate • Scroll to zoom
          </div>
        </div>

        {/* COLUMNA DERECHA: FORMULARIO */}
        <div className="col-sm-7 p-5" style={{ overflowY: 'auto', height: '80vh' }}>
          <div className="row">
            
            {/* SUB-COLUMNA 1 */}
            <div className="col-sm-6">
              <div className="form-group mb-3">
                <label>MONTH SELECT</label>
                <select 
                  className="form-control" 
                  value={gemIndex} 
                  onChange={(e) => setGemIndex(Number(e.target.value))}
                >
                  <option value="0">January Garnet</option>
                  <option value="1">February Amethyst</option>
                  <option value="2">March Aquamarine</option>
                  <option value="3">April Diamond</option>
                  <option value="4">May Emerald</option>
                  <option value="5">June Lavender</option>
                  <option value="6">July Ruby</option>
                  <option value="7">August Peridot</option>
                  <option value="8">September Sapphire</option>
                  <option value="9">October Tourmaline</option>
                  <option value="10">November Citrine</option>
                  <option value="11">December Blue Topaz</option>
                </select>
              </div>

              <div className="form-group mb-3">
                <label>TOP TEXT 1 (Limit 15)</label>
                <input 
                  type="text" className="form-control" maxLength={15}
                  value={textTop1} onChange={(e) => setTextTop1(e.target.value.toUpperCase())}
                />
              </div>

              <div className="form-group mb-3">
                <label>LEFT TEXT (Limit 8)</label>
                <input 
                  type="text" className="form-control" maxLength={8}
                  value={textLeft} onChange={(e) => setTextLeft(e.target.value.toUpperCase())}
                />
              </div>

              <div className="form-group mb-3">
                <label className="btn btn-primary d-block text-left">SELECT LEFT IMAGE</label>
                <select 
                  className="form-control" 
                  value={graphLeft} onChange={(e) => setGraphLeft(e.target.value)}
                >
                  <option value="soccer_ball">Soccer Ball</option>
                  <option value="graduate">Graduate</option>
                </select>
              </div>
            </div>

            {/* SUB-COLUMNA 2 */}
            <div className="col-sm-6">
              <div className="form-group mb-3">
                <label>RING COLOR</label>
                <select 
                  className="form-control"
                  value={metalType} onChange={(e) => setMetalType(e.target.value)}
                >
                  <option value="gold">Sterling Silver Gold Plated</option>
                  <option value="silver">Sterling Silver Platinium</option>
                  <option value="rose">Sterling Silver Rose Gold Plated</option>
                  <option value="gold">10kt Yellow Gold</option>
                  <option value="silver">10kt White Gold</option>
                  <option value="cad">CAD Color</option>
                  <option value="wax">Wax Color</option>
                </select>
              </div>

              <div className="form-group mb-3">
                <label>TOP TEXT 2 (Limit 14)</label>
                <input 
                  type="text" className="form-control" maxLength={14}
                  value={textTop2} onChange={(e) => setTextTop2(e.target.value.toUpperCase())}
                />
              </div>

              <div className="form-group mb-3">
                <label>RIGHT TEXT (Limit 8)</label>
                <input 
                  type="text" className="form-control" maxLength={8}
                  value={textRight} onChange={(e) => setTextRight(e.target.value.toUpperCase())}
                />
              </div>

              <div className="form-group mb-3">
                <label className="btn btn-primary d-block text-left">SELECT RIGHT IMAGE</label>
                <select 
                  className="form-control"
                  value={graphRight} onChange={(e) => setGraphRight(e.target.value)}
                >
                  <option value="soccer_ball">Soccer Ball</option>
                  <option value="graduate">Graduate</option>
                </select>
              </div>

              <div className="form-group mb-3">
                <label>INSIDE TEXT (Limit 18)</label>
                <input 
                  type="text" className="form-control" maxLength={18}
                  value={textInside} onChange={(e) => setTextInside(e.target.value.toUpperCase())}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}