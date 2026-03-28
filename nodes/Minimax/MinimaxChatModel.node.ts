import type {
	INodeType,
	INodeTypeDescription,
	ISupplyDataFunctions,
	SupplyData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';
import { API_ENDPOINTS, getApiType, isCodingPlan } from './GenericFunctions';

export class MinimaxChatModel implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'MiniMax Chat Model',
		name: 'minimaxChatModel',
		icon: { light: 'file:minimax.svg', dark: 'file:minimax-dark.svg' },
		group: ['transform'],
		version: 1,
		description: 'MiniMax Chat Model for use with AI Agents and Chains',
		defaults: {
			name: 'MiniMax Chat Model',
		},
		codex: {
			categories: ['AI'],
			subcategories: {
				AI: ['Language Models', 'Root Nodes'],
				'Language Models': ['Chat Models (Recommended)'],
			},
		},
		inputs: [],
		outputs: [NodeConnectionTypes.AiLanguageModel],
		outputNames: ['Model'],
		credentials: [
			{
				name: 'minimaxApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Model',
				name: 'model',
				type: 'options',
				options: [
					{ name: 'MiniMax-M2.7', value: 'MiniMax-M2.7' },
					{ name: 'MiniMax-M2.7 Highspeed', value: 'MiniMax-M2.7-highspeed' },
					{ name: 'MiniMax-M2.5', value: 'MiniMax-M2.5' },
					{ name: 'MiniMax-M2.5 Highspeed', value: 'MiniMax-M2.5-highspeed' },
					{ name: 'MiniMax-M2.1', value: 'MiniMax-M2.1' },
					{ name: 'MiniMax-M2.1 Highspeed', value: 'MiniMax-M2.1-highspeed' },
					{ name: 'MiniMax-M2', value: 'MiniMax-M2' },
					{ name: 'M2-her (Roleplay)', value: 'M2-her' },
				],
				default: 'MiniMax-M2.5',
				description: 'The model to use for chat completions',
			},
			{
				displayName: 'Options',
				name: 'options',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				options: [
					{
						displayName: 'Temperature',
						name: 'temperature',
						type: 'number',
						default: 0.7,
						typeOptions: { minValue: 0, maxValue: 2, numberPrecision: 1 },
						description: 'Controls randomness in the output',
					},
					{
						displayName: 'Max Tokens',
						name: 'maxTokens',
						type: 'number',
						default: 1024,
						typeOptions: { minValue: 1, maxValue: 204800 },
						description: 'Maximum number of tokens to generate',
					},
					{
						displayName: 'Top P',
						name: 'topP',
						type: 'number',
						default: 0.95,
						typeOptions: { minValue: 0, maxValue: 1, numberPrecision: 2 },
						description: 'Nucleus sampling parameter',
					},
				],
			},
		],
	};

	async supplyData(
		this: ISupplyDataFunctions,
		itemIndex: number,
	): Promise<SupplyData> {
		const credentials = await this.getCredentials('minimaxApi');
		const modelName = this.getNodeParameter('model', itemIndex) as string;
		const options = this.getNodeParameter('options', itemIndex, {}) as {
			temperature?: number;
			maxTokens?: number;
			topP?: number;
		};

		const temperature = options.temperature ?? 0.7;
		const maxTokens = options.maxTokens ?? 1024;
		const topP = options.topP ?? 0.95;
		const apiKey = credentials.apiKey as string;
		const type = getApiType(credentials.apiType);
		const ep = API_ENDPOINTS[type];

		if (isCodingPlan(type)) {
			const { ChatAnthropic } = await import('@langchain/anthropic');
			const model = new ChatAnthropic({
				anthropicApiKey: apiKey,
				modelName,
				temperature,
				maxTokens,
				topP,
				clientOptions: {
					baseURL: (ep as typeof API_ENDPOINTS['intlCodingPlan']).anthropicBase,
				},
			});
			return { response: model };
		}

		const { ChatOpenAI } = await import('@langchain/openai');
		const model = new ChatOpenAI({
			openAIApiKey: apiKey,
			modelName,
			temperature,
			maxTokens,
			topP,
			configuration: {
				baseURL: (ep as typeof API_ENDPOINTS['intlStandard']).openaiBase,
			},
		});
		return { response: model };
	}
}
