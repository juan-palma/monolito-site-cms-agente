// src/components/ColorPicker.tsx
'use client';

import React, { useRef, useCallback } from 'react';
import type { TextFieldClientComponent } from 'payload';
import { useField, FieldLabel, FieldDescription } from '@payloadcms/ui';

// Validación HEX o var(...)
const isValidHex = (hex: string): boolean => {
	if (!hex) return false;
	// Acepta hex válido o var(....)
	return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(hex) || /^var\(--.+\)$/.test(hex.trim());
};


// Asegura que siempre haya un `#` al inicio excepto si es var(...)
const normalizeColor = (input: string): string => {
	if (!input) return '';
	const trimmed = input.trim();

	// Si es variable CSS, retornar tal cual
	if (trimmed.startsWith('var(')) return trimmed;
	return trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
};


// Convierte #RGB → #RRGGBB para el input[type=color]
const expandShortHex = (hex: string): string => {
	if (!hex || hex.length !== 4 || !hex.startsWith('#')) return hex;
	const [, r, g, b] = hex.split('');
	return `#${r}${r}${g}${g}${b}${b}`;
};

export const ColorPicker: TextFieldClientComponent = (props) => {
	const { path, field } = props;
	const { value, setValue } = useField<string>({ path });

	const label = field?.label;
	const required = field?.required;
	const admin = field?.admin;

	const currentColor = (value as string) || '';
	const isValid = isValidHex(currentColor);

	// input[type=color] solo acepta #RRGGBB
	const colorInputValue = isValid
		? (currentColor.length === 4 ? expandShortHex(currentColor) : currentColor)
		: '#000000';

	// Ref para el input type="color" oculto
	const colorInputRef = useRef<HTMLInputElement>(null);

	// --- Historial para Ctrl+Z / Ctrl+Shift+Z ---
	const history = useRef<string[]>([currentColor]);
	const historyIndex = useRef(0);
	const MAX_HISTORY_LENGTH = 50;

	const pushHistory = useCallback(
		(newValue: string) => {
			// Cortar el historial hasta la posición actual +1 (descartar redo)
			const h = history.current.slice(0, historyIndex.current + 1);
			// Agregar nuevo valor
			h.push(newValue);

			// Si supera límite, elimina el primero
			if (h.length > MAX_HISTORY_LENGTH) {
				h.shift(); // elimina el primer elemento (más antiguo)
			}

			history.current = h;
			// Ajustar índice al final del arreglo (último elemento)
			historyIndex.current = h.length - 1;
		},
		[]
	);

	const handleUndoRedo = useCallback(
		(e: React.KeyboardEvent<HTMLInputElement>) => {
			const isUndo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey;
			const isRedo =
				(e.ctrlKey || e.metaKey) &&
				(e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey));

			if (isUndo && historyIndex.current > 0) {
				e.preventDefault();
				historyIndex.current -= 1;
				const prev = history.current[historyIndex.current];
				setValue(prev);
			}

			if (isRedo && historyIndex.current < history.current.length - 1) {
				e.preventDefault();
				historyIndex.current += 1;
				const next = history.current[historyIndex.current];
				setValue(next);
			}
		},
		[setValue]
	);

	// Text input → normaliza y guarda + pushHistory
	const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const normalized = normalizeColor(e.target.value);
		setValue(normalized);
		pushHistory(normalized);
	};

	// Color input → guarda directamente + pushHistory
	const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
		pushHistory(e.target.value);
	};

	// Abrir el selector de color cuando se hace click en el preview
	const handlePreviewClick = () => {
		if (colorInputRef.current) {
			colorInputRef.current.click();
		}
	};

	const inputId = `${path}-input`;
	const errorId = `${path}-error`;

	return (
		<div style={{ marginBottom: '1.5rem' }}>
			<FieldLabel htmlFor={inputId} label={label} required={required} />

			<div
				className="field-type text field-type__wrap"
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: '0.75rem',
					marginTop: '0.5rem',
				}}
			>
				{/* Input texto */}
				<input
					id={inputId}
					type="text"
					value={currentColor}
					onChange={handleTextChange}
					onKeyDown={handleUndoRedo}
					placeholder={(admin?.placeholder as string) || '#FFFFFF'}
					aria-invalid={!!currentColor && !isValid}
					aria-describedby={(!isValid && currentColor) ? errorId : undefined}
				/>

				{/* Input type="color" OCULTO - solo para funcionalidad */}
				<input
					ref={colorInputRef}
					type="color"
					value={colorInputValue}
					onChange={handleColorChange}
					title="Selecciona un color"
					style={{
						position: 'absolute',
						opacity: 0,
						pointerEvents: 'none',
						width: 0,
						height: 0,
						overflow: 'hidden',
					}}
				/>

				{/* Vista previa - ahora hace click en el input color */}
				<div
					onClick={handlePreviewClick}
					style={{
						width: '3rem',
						height: '3rem',
						borderRadius: '0.375rem',
						border: isValid ? '2px solid #e5e7eb' : '2px dashed #d1d5db',
						backgroundColor: isValid ? currentColor : 'transparent',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
						aspectRatio: '1 / 1',
						cursor: 'pointer',
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = 'scale(1.05)';
						e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = 'scale(1)';
						e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
					}}
					title="Haz click para seleccionar un color"
				>
					{currentColor && !isValid && (
						<span
							style={{
								color: '#ef4444',
								fontWeight: 'bold',
								fontSize: '1.125rem',
							}}
						>
							!
						</span>
					)}
				</div>
			</div>

			{admin?.description && (
				<FieldDescription description={admin.description} path={path} />
			)}

			{currentColor && !isValid && (
				<div
					id={errorId}
					style={{
						color: '#ef4444',
						fontSize: '0.75rem',
						marginTop: '0.5rem',
						fontWeight: '500',
					}}
				>
					Formato inválido. Usa #FFF o #FFFFFF
				</div>
			)}
		</div>
	);
};

export default ColorPicker;