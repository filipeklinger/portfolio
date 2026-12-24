import React, { useEffect, useRef } from 'react';

export interface MatrixRainCanvasProps {
  className?: string;
  /** 
   * Multiplicador de velocidade de queda das letras.
   * @default 0.4
   */
  speed?: number;
  /** 
   * Taxa de quadros (FPS) da animação.
   * @default 24
   */
  fps?: number;
  /** 
   * Tamanho da fonte dos caracteres em pixels.
   * @default 14
   */
  fontSize?: number;
  /**
   * Se true, aplica uma máscara gradiente que faz as letras desvanecerem suavemente no final do canvas.
   * @default true
   */
  fadeBottom?: boolean;
}

export const MatrixRainCanvas: React.FC<MatrixRainCanvasProps> = ({
  className,
  speed = 0.4,
  fps = 24,
  fontSize = 14,
  fadeBottom = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const characters = '0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEF';
    const randomChar = () => characters.charAt(Math.floor(Math.random() * characters.length));
    const randomSpeed = () => speed * (0.75 + Math.random() * 0.5);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frameInterval = 1000 / fps;
    let animationFrameId = 0;
    let lastTime = 0;
    let isVisible = true;

    // Cada coluna possui sua posição vertical e um fator de velocidade levemente individual
    const drops: { y: number; columnSpeed: number }[] = [];

    // Quadro único, usado quando o usuário prefere menos movimento
    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px 'Courier New', monospace`;
      ctx.fillStyle = '#3b82f6';
      const rows = Math.ceil(canvas.height / fontSize);
      for (let i = 0; i < drops.length; i++) {
        const start = Math.floor(Math.random() * rows);
        const length = 4 + Math.floor(Math.random() * 8);
        for (let j = 0; j < length; j++) {
          ctx.globalAlpha = (j + 1) / length;
          ctx.fillText(randomChar(), i * fontSize, (start + j) * fontSize);
        }
      }
      ctx.globalAlpha = 1;
    };

    const draw = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(draw);

      // Controle estrito de FPS (evita velocidade excessiva em telas de 120Hz/144Hz)
      const delta = currentTime - lastTime;
      if (delta < frameInterval) return;
      lastTime = currentTime - (delta % frameInterval);

      // Rastro: limpa a tela com fundo semitransparente (#0f172a / slate-900)
      ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'Courier New', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        const gridY = Math.floor(drop.y);

        if (gridY >= 0) {
          const x = i * fontSize;
          const pixelY = gridY * fontSize;

          // Caractere da frente (cabeça da gota) com brilho azul ciano
          ctx.fillStyle = '#93c5fd';
          ctx.fillText(randomChar(), x, pixelY);

          // Caractere seguinte na cor azul padrão da marca
          if (gridY > 1) {
            ctx.fillStyle = '#3b82f6';
            ctx.fillText(randomChar(), x, pixelY - fontSize);
          }
        }

        // Reinicia a coluna no topo ao ultrapassar o final do canvas
        if (gridY * fontSize > canvas.height && Math.random() > 0.975) {
          drop.y = 0;
          drop.columnSpeed = randomSpeed();
        }

        drop.y += drop.columnSpeed;
      }
    };

    // Liga, pausa ou desenha o quadro estático conforme visibilidade e preferência
    const refresh = () => {
      cancelAnimationFrame(animationFrameId);
      if (reducedMotion.matches) drawStatic();
      else if (isVisible) animationFrameId = requestAnimationFrame(draw);
    };

    // Ajusta o canvas ao contêiner e cria ou remove colunas para cobrir a largura
    const updateSize = () => {
      const width = canvas.parentElement?.clientWidth ?? window.innerWidth;
      const height = canvas.parentElement?.clientHeight ?? window.innerHeight;
      // Redefinir o tamanho limpa o canvas, então só faz isso se ele mudou
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;

      const columns = Math.ceil(width / fontSize);
      drops.length = Math.min(drops.length, columns);
      while (drops.length < columns) {
        drops.push({ y: Math.floor(Math.random() * -50), columnSpeed: randomSpeed() });
      }
      if (reducedMotion.matches) drawStatic();
    };

    updateSize();
    refresh();

    // Pausa a animação enquanto o canvas está fora da tela
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === isVisible) return;
      isVisible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);

    window.addEventListener('resize', updateSize);
    reducedMotion.addEventListener('change', refresh);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
      reducedMotion.removeEventListener('change', refresh);
    };
  }, [speed, fps, fontSize]);

  const maskStyle: React.CSSProperties = fadeBottom
    ? {
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1) 60%, rgba(0, 0, 0, 0) 100%)',
        maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1) 60%, rgba(0, 0, 0, 0) 100%)',
      }
    : {};

  return (
    <canvas
      ref={canvasRef}
      style={maskStyle}
      className={`absolute inset-0 pointer-events-none ${className || ''}`}
    />
  );
};

export default MatrixRainCanvas;