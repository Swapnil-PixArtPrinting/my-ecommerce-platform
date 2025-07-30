import { Injectable } from '@nestjs/common';
import {
	DynamoDBClient,
	PutItemCommand,
	GetItemCommand,
	QueryCommand,
	DeleteItemCommand,
	UpdateItemCommand,
	BatchWriteItemCommand,
	ScanCommand,
	AttributeValue,
} from '@aws-sdk/client-dynamodb';

@Injectable()
export class DynamoDBService {
	private dynamoClient: DynamoDBClient;

	constructor() {
		this.dynamoClient = new DynamoDBClient({
			region: process.env['AWS_REGION'] || 'us-east-1',
		});
	}

	async putItem(
		tableName: string,
		item: Record<string, AttributeValue>,
		condition?: string,
	): Promise<void> {
		const command = new PutItemCommand({
			TableName: tableName,
			Item: item,
			ConditionExpression: condition,
		});
		await this.dynamoClient.send(command);
	}

	async getItem(
		tableName: string,
		key: Record<string, AttributeValue>,
	): Promise<Record<string, AttributeValue> | null> {
		const command = new GetItemCommand({
			TableName: tableName,
			Key: key,
		});
		const response = await this.dynamoClient.send(command);
		return response.Item || null;
	}

	async query(
		tableName: string,
		keyCondition: string,
		expressionValues: Record<string, AttributeValue>,
		indexName?: string,
	): Promise<Record<string, AttributeValue>[]> {
		const command = new QueryCommand({
			TableName: tableName,
			KeyConditionExpression: keyCondition,
			ExpressionAttributeValues: expressionValues,
			IndexName: indexName,
		});
		const response = await this.dynamoClient.send(command);
		return response.Items || [];
	}

	async scan(
		tableName: string,
		filterExpression?: string,
		expressionValues?: Record<string, AttributeValue>,
	): Promise<Record<string, AttributeValue>[]> {
		const command = new ScanCommand({
			TableName: tableName,
			FilterExpression: filterExpression,
			ExpressionAttributeValues: expressionValues,
		});
		const response = await this.dynamoClient.send(command);
		return response.Items || [];
	}

	async deleteItem(
		tableName: string,
		key: Record<string, AttributeValue>,
		condition?: string,
	): Promise<void> {
		const command = new DeleteItemCommand({
			TableName: tableName,
			Key: key,
			ConditionExpression: condition,
		});
		await this.dynamoClient.send(command);
	}

	async updateItem(
		tableName: string,
		key: Record<string, AttributeValue>,
		updateExpression: string,
		expressionValues: Record<string, AttributeValue>,
	): Promise<void> {
		const command = new UpdateItemCommand({
			TableName: tableName,
			Key: key,
			UpdateExpression: updateExpression,
			ExpressionAttributeValues: expressionValues,
		});
		await this.dynamoClient.send(command);
	}

	async batchWrite(tableName: string, items: Record<string, AttributeValue>[]): Promise<void> {
		const batchSize = 25; // DynamoDB batch write limit
		for (let i = 0; i < items.length; i += batchSize) {
			const batch = items.slice(i, i + batchSize);
			const command = new BatchWriteItemCommand({
				RequestItems: {
					[tableName]: batch.map((item) => ({
						PutRequest: { Item: item },
					})),
				},
			});
			await this.dynamoClient.send(command);
		}
	}
}
