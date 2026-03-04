import type {
	IAuthenticateGeneric,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class MinimaxApi implements ICredentialType {
	name = 'minimaxApi';

	displayName = 'MiniMax API';

	documentationUrl = 'https://platform.minimax.io/docs/api-reference/api-overview';

	icon: Icon = { light: 'file:minimax.svg', dark: 'file:minimax-dark.svg' };

	properties: INodeProperties[] = [
		{
			displayName: 'API Type',
			name: 'apiType',
			type: 'options',
			options: [
				{
					name: 'International — Standard (Pay-as-you-go)',
					value: 'intlStandard',
				},
				{
					name: 'International — Coding Plan (Subscription)',
					value: 'intlCodingPlan',
				},
				{
					name: '中国版 — Standard（按量付费）',
					value: 'cnStandard',
				},
				{
					name: '中国版 — Coding Plan（订阅制）',
					value: 'cnCodingPlan',
				},
			],
			default: 'intlStandard',
			description:
				'International uses api.minimax.io; China uses api.minimaxi.com. Standard and Coding Plan keys are NOT interchangeable.',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
		{
			displayName: 'Group ID',
			name: 'groupId',
			type: 'string',
			default: '',
			description:
				'MiniMax Group ID from the console (optional, only for Standard legacy v1 API)',
			displayOptions: {
				show: {
					apiType: ['intlStandard', 'cnStandard'],
				},
			},
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};
}
