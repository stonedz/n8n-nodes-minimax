import type {
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	IN8nHttpFullResponse,
	INodeExecutionData,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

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

export async function addGroupId(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const credentials = await this.getCredentials('minimaxApi');
	if (credentials.groupId) {
		requestOptions.qs = requestOptions.qs || {};
		(requestOptions.qs as Record<string, string>).GroupId =
			credentials.groupId as string;
	}
	return requestOptions;
}
