import type { INodeType, INodeTypeDescription } from 'n8n-workflow';
import { chatFields, chatOperations } from './ChatDescription';

export class Minimax implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'MiniMax',
		name: 'minimax',
		icon: { light: 'file:minimax.svg', dark: 'file:minimax-dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Consume MiniMax AI API',
		defaults: {
			name: 'MiniMax',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'minimaxApi',
				required: true,
			},
		],
		requestDefaults: {
			ignoreHttpStatusErrors: true,
			baseURL: 'https://api.minimax.chat',
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Chat',
						value: 'chat',
					},
				],
				default: 'chat',
			},

			...chatOperations,
			...chatFields,
		],
	};
}
