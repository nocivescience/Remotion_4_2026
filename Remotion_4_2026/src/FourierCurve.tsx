import React from 'react';
import {
	AbsoluteFill,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

// Definimos los vectores rotando (Epiciclos)
// Amplitud: Radio del círculo
// Frecuencia: Velocidad de rotación
// Fase: Ángulo inicial en radianes
const circles = [
	{ amplitude: 120, freq: 1, phase: 0 },
	{ amplitude: 60, freq: 2, phase: 0.5 },
	{ amplitude: 30, freq: -3, phase: 1 },
	{ amplitude: 15, freq: 5, phase: 0.2 },
	{ amplitude: 10, freq: -7, phase: 0.8 },
];

export const FourierEpiciclesR: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps, width, height } = useVideoConfig();
	
	// Tiempo normalizado (controla la velocidad global de la simulación)
	const t = (frame / (fps * 4)) * 2 * Math.PI; 

	// Punto de origen (Centro de la pantalla)
	let currentX = width / 2;
	let currentY = height / 2;

	// Calculamos la cadena de vectores (Suma de fasores)
	const points = circles.map((c) => {
		const prevX = currentX;
		const prevY = currentY;
		
		// Ecuación: r * e^(i * (w*t + phi))
		currentX += c.amplitude * Math.cos(c.freq * t + c.phase);
		currentY += c.amplitude * Math.sin(c.freq * t + c.phase);

		return { prevX, prevY, x: currentX, y: currentY, r: c.amplitude };
	});

	return (
		<AbsoluteFill style={{ backgroundColor: '#050505' }}>
			<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
				<defs>
					<filter id="glow">
						<feGaussianBlur stdDeviation="4" result="coloredBlur" />
						<feMerge>
							<feMergeNode in="coloredBlur" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>

				{/* Dibujamos la jerarquía de círculos y vectores */}
				{points.map((p, i) => (
					<g key={i} filter="url(#glow)">
						{/* Círculo de la órbita */}
						<circle
							cx={p.prevX}
							cy={p.prevY}
							r={p.r}
							fill="none"
							stroke="rgba(0, 212, 255, 0.15)"
							strokeWidth="1"
						/>
						{/* Vector/Brazo rotatorio */}
						<line
							x1={p.prevX}
							y1={p.prevY}
							x2={p.x}
							y2={p.y}
							stroke="#00d4ff"
							strokeWidth="2"
							strokeLinecap="round"
						/>
					</g>
				))}

				{/* El "puntero" final que dibuja la curva */}
				<circle
					cx={currentX}
					cy={currentY}
					r="4"
					fill="white"
					filter="url(#glow)"
				/>
			</svg>

			{/* Etiqueta técnica */}
			<div style={{
				position: 'absolute',
				bottom: 60,
				width: '100%',
				textAlign: 'center',
				color: '#00d4ff',
				fontFamily: 'monospace',
				fontSize: 22,
				letterSpacing: '2px',
				opacity: 0.8
			}}>
				SUMATORIA DE FASORES
			</div>
		</AbsoluteFill>
	);
};