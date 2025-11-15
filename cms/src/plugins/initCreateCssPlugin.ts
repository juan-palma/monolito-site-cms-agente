import { Config, Plugin } from 'payload'
import { runCreateCss } from '../utils/runCreateCss';

export const initCreateCssPlugin: Plugin = (incomingConfig: Config): Config => {
	const config: Config = {
		...incomingConfig,

		onInit: async payload => {
			if (incomingConfig.onInit) await incomingConfig.onInit(payload)
			// Add additional onInit code here
			const req = { payload } as any;
			await runCreateCss(req).catch(console.error);
			console.log('CSS generado al iniciar Payload');
		}
		//...incomingConfig,
		//// Extiende la configuración añadiendo hook después de iniciar Payload
		//return {
		//  ...config,
		//  hooks: {
		//    ...(config.hooks ?? {}),
		//    afterInit: async (payload: Payload) => {
		//      const req = { payload } as any;
		//      await runCreateCss(req).catch(console.error);
		//      console.log('CSS generado al iniciar Payload');
		//    },
		//  },
		//};
	};

	return config;
}
