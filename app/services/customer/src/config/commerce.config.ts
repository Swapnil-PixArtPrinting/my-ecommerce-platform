import { registerAs } from '@nestjs/config';
import { CommerceProviderType } from '@comcore/core-commerce';

export default registerAs('commerce', () => ({
	provider: process.env.COMMERCE_PROVIDER || CommerceProviderType.COMMERCE_TOOLS,
	// Add other commerce-related configurations here
	config: {
		// Commerce Tools specific config
		commerceTools: {
			projectKey: process.env.CT_PROJECT_KEY,
			clientId: process.env.CT_CLIENT_ID,
			clientSecret: process.env.CT_CLIENT_SECRET,
		},
		// One Commerce specific config
		oneCommerce: {
			apiKey: process.env.ONE_COMMERCE_API_KEY,
			endpoint: process.env.ONE_COMMERCE_ENDPOINT,
		},
	},
}));
