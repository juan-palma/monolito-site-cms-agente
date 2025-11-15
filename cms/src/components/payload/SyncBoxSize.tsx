// src/components/payload/SyncBoxSize.tsx
'use client';

import { useEffect } from 'react';

/**
 * Copia en todo momento el ancho y alto de
 * `.template-minimal__wrap` dentro de `#backBoxLogin`.
 */
export default function SyncBoxSize() {
  useEffect(() => {
    const source = document.querySelector<HTMLElement>(
      '.template-minimal__wrap'
    );
    const target = document.getElementById('backBoxLogin');

    if (!source || !target) return; // Nada que medir

    /** Función que aplica las medidas al target */
    const applySize = () => {
      // 1️⃣ Eliminar el elemento .loading dentro de #backBoxLogin
      const loading = target.querySelector('.loading');
      if (loading) loading.remove();

      // 2️⃣ Esperar 600ms y ajustar tamaño
      setTimeout(() => {
        const { width, height } = source.getBoundingClientRect();
        target.style.width = `${width}px`;
        target.style.height = `${height}px`;

        // 3️⃣ Esperar 1s más y mostrar los elementos
        setTimeout(() => {
          const brand = document.querySelector('.login__brand') as HTMLElement | null;
          const form = document.querySelector('.login__form') as HTMLElement | null;
          if (brand) brand.style.opacity = '1';
          if (form) form.style.opacity = '1';
        }, 400);
      }, 600);
    };

    // 1️⃣ Ejecutar una vez al montar
    applySize();

    // 2️⃣ Actualizar cuando cambie el source (ResizeObserver)
    const observer = new ResizeObserver(applySize);
    observer.observe(source);

    // 3️⃣ Reactualizar si la ventana se redimensiona
    window.addEventListener('resize', applySize);

    // 4️⃣ Limpieza al desmontar
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', applySize);
    };
  }, []);

  return null; // No renderiza nada visible
}
