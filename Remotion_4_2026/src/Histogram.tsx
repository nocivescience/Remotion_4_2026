import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";

const NUM_SAMPLES = 1000;
const MAX_N = 50;
const BINS = 30;

// Usamos nombres de argumentos distintos para evitar el "rojo" (shadowing)
const generarPromedio = (cantidadMuestras: number) => {
  let suma = 0;
  for (let i = 0; i < cantidadMuestras; i++) {
    suma += Math.random();
  }
  return suma / cantidadMuestras;
};

const generarDatos = (cantidadMuestras: number) => {
  const datos = [];
  for (let i = 0; i < NUM_SAMPLES; i++) {
    datos.push(generarPromedio(cantidadMuestras));
  }
  return datos;
};

const histograma = (datos: number[], bins: number) => {
  const hist = new Array(bins).fill(0);
  datos.forEach((d) => {
    const index = Math.min(Math.floor(d * bins), bins - 1);
    hist[index]++;
  });
  return hist;
};

export const Histogram: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // 1. Calculamos N basándonos en el frame
  const nActual = Math.max(1, Math.floor((frame / durationInFrames) * MAX_N));

  // 2. IMPORTANTE: Usamos useMemo para que no recalcule 
  // si el frame no cambia (optimización de renderizado)
  const hist = useMemo(() => {
    const datos = generarDatos(nActual);
    return histograma(datos, BINS);
  }, [nActual]);

  return (
    <AbsoluteFill style={{ backgroundColor: "white", padding: 40 }}>
      <h1 style={{ color: "black", fontFamily: "sans-serif" }}>
        Teorema del Límite Central: n = {nActual}
      </h1>

      <div style={{ 
        display: "flex", 
        alignItems: "flex-end", 
        height: 400, 
        borderBottom: "2px solid black",
        paddingBottom: "10px"
      }}>
        {hist.map((h, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${(h / NUM_SAMPLES) * 1000}px`, // Escalado visual
              marginRight: 2,
              backgroundColor: "#3b82f6",
              transition: "height 0.1s ease-out"
            }}
          />
        ))}
      </div>
      <p style={{ color: "#666", marginTop: 20 }}>
        A medida que n aumenta, la distribución se vuelve normal.
      </p>
    </AbsoluteFill>
  );
};