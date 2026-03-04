import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	IN8nHttpFullResponse,
	INodeExecutionData,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

const API_ENDPOINTS = {
	intlStandard: {
		baseURL: 'https://api.minimax.io',
		chatPath: '/v1/text/chatcompletion_v2',
		openaiBase: 'https://api.minimax.io/v1',
	},
	intlCodingPlan: {
		baseURL: 'https://api.minimax.io',
		anthropicPath: '/anthropic/v1/messages',
		anthropicBase: 'https://api.minimax.io/anthropic',
	},
	cnStandard: {
		baseURL: 'https://api.minimaxi.com',
		chatPath: '/v1/text/chatcompletion_v2',
		openaiBase: 'https://api.minimaxi.com/v1',
	},
	cnCodingPlan: {
		baseURL: 'https://api.minimaxi.com',
		anthropicPath: '/anthropic/v1/messages',
		anthropicBase: 'https://api.minimaxi.com/anthropic',
	},
} as const;

type ApiType = keyof typeof API_ENDPOINTS;

function getApiType(apiType: unknown): ApiType {
	if (
		typeof apiType === 'string' &&
		apiType in API_ENDPOINTS
	) {
		return apiType as ApiType;
	}
	if (apiType === 'standard') return 'cnStandard';
	if (apiType === 'codingPlan') return 'cnCodingPlan';
	return 'intlStandard';
}

function isCodingPlan(type: ApiType): boolean {
	return type === 'intlCodingPlan' || type === 'cnCodingPlan';
}

export { API_ENDPOINTS, getApiType, isCodingPlan };

export async function sendErrorPostReceive(
	this: IExecuteSingleFunctions,
	data: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (
		String(response.statusCode).startsWith('4') ||
		String(response.statusCode).startsWith('5')
	) {
		throw new NodeApiError(this.getNode(), response as unknown as JsonObject);
	}
	return data;
}

export async function configureRequest(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const credentials = await this.getCredentials('minimaxApi');
	const type = getApiType(credentials.apiType);
	const ep = API_ENDPOINTS[type];

	if (isCodingPlan(type)) {
		requestOptions.baseURL = ep.baseURL;
		requestOptions.url = (ep as typeof API_ENDPOINTS['intlCodingPlan']).anthropicPath;

		const body = (requestOptions.body ?? {}) as Record<string, unknown>;
		const messages = (body.messages ?? []) as Array<{
			role: string;
			content: string;
		}>;

		const systemParts = messages
			.filter((m) => m.role === 'system')
			.map((m) => m.content);
		const nonSystemMessages = messages
			.filter((m) => m.role !== 'system')
			.map((m) => ({ role: m.role, content: m.content }));

		const anthropicBody: Record<string, unknown> = {
			model: body.model,
			max_tokens: (body.max_tokens as number) || 1024,
			messages: nonSystemMessages,
		};

		if (systemParts.length > 0) {
			anthropicBody.system = systemParts.join('\n');
		}
		if (body.temperature !== undefined) {
			anthropicBody.temperature = body.temperature;
		}
		if (body.top_p !== undefined) {
			anthropicBody.top_p = body.top_p;
		}

		requestOptions.body = anthropicBody;
		delete requestOptions.qs;
	} else {
		requestOptions.baseURL = ep.baseURL;
		requestOptions.url = (ep as typeof API_ENDPOINTS['intlStandard']).chatPath;

		if (credentials.groupId) {
			requestOptions.qs = requestOptions.qs || {};
			(requestOptions.qs as Record<string, string>).GroupId =
				credentials.groupId as string;
		}
	}

	return requestOptions;
}

export async function simplifyOutputPostReceive(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	const simplify = this.getNodeParameter('simplifyOutput') as boolean;
	if (!simplify) return items;

	const body = response.body as Record<string, unknown>;
	const credentials = await this.getCredentials('minimaxApi');
	const type = getApiType(credentials.apiType);

	if (isCodingPlan(type)) {
		const content = (body.content ?? []) as Array<{
			type: string;
			text?: string;
			thinking?: string;
		}>;
		const textParts = content
			.filter((c) => c.type === 'text')
			.map((c) => c.text ?? '');
		const thinkingParts = content
			.filter((c) => c.type === 'thinking')
			.map((c) => c.thinking ?? '');

		const result: IDataObject = {
			message: { role: 'assistant', content: textParts.join('') },
		};
		if (thinkingParts.length > 0) {
			result.thinking = thinkingParts.join('\n');
		}
		return [{ json: result }];
	}

	const choices = (body.choices ?? []) as Array<{
		message: IDataObject;
	}>;
	return choices.map((choice) => ({
		json: { message: choice.message } as IDataObject,
	}));
}
