import path from 'path';
import fs from 'fs/promises';
import type { PayloadRequest } from 'payload';
import { generateCssVariables } from "../scripts/astro/CssBasicCMS";

// Esta función recibe el objeto req con acceso a payload y genera/actualiza el CSS según tu lógica
export async function runCreateCss(req: PayloadRequest) {
	// Leer Global 'system' para obtener nombre de archivo CSS previo
	const systemGlobal = await req.payload.findGlobal({ slug: 'system', req });

	// Eliminar archivo CSS previo si existe
	if (systemGlobal?.head?.nombreArchivoCSS) {
		const archivoPrevio = systemGlobal.head.nombreArchivoCSS;
		const rutaPrevioPublic = path.join(process.cwd(), '../site/public/css', archivoPrevio);
		const rutaPrevioDist = path.join(process.cwd(), '../site/dist/client/css', archivoPrevio);

		// Intentar eliminar en public/css si existe
		try {
			await fs.unlink(rutaPrevioPublic);
		} catch {
			// Si no existe, intentar eliminar en dist/client/css
			try {
				await fs.unlink(rutaPrevioDist);
			} catch { }
		}
	}

	// Obtener el documento del global que usas para generar CSS (ejemplo 'general-site' o 'PageHome')
	// Ajusta el slug según tu configuración real
	const doc = await req.payload.findGlobal({ slug: 'general-site', req });

	// Aquí debe ir tu función que genera CSS a partir de doc
	// Importa o pasa generateCssVariables
	//  import { generateCssVariables } from '../scripts/astro/CssBasicCMS'; // Cambia ruta y función si es necesario

	const cssMainCMS = generateCssVariables(doc);

	// Generar nombre único con timestamp para cache perpetua
	const timestamp = Date.now();
	const fileName = `style-main-cms-${timestamp}.css`;

	// Definir ruta base de css (priorizar public/css)
	let cssFolderPath = path.join(process.cwd(), '../site/public/css');
	try {
		// Verifica que existe
		await fs.access(cssFolderPath);
	} catch {
		// Si no existe, usa la ruta de producción
		cssFolderPath = path.join(process.cwd(), '../site/dist/client/css');
	}

	// Ruta completa del archivo CSS
	const cssPath = path.join(cssFolderPath, fileName);
	try {
		// Guardar archivo con nombre único
		await fs.writeFile(cssPath, cssMainCMS);

		// Actualizar el documento Global con el nombre del nuevo archivo
		await req.payload.updateGlobal({
			slug: 'system',
			req,
			data: { head: { nombreArchivoCSS: fileName } },
		});
	} catch (error) {
		console.error('Error creando archivo CSS:', error);
	}
}
