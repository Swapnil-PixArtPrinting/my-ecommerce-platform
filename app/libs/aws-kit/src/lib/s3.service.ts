import { Injectable } from '@nestjs/common';
import {
	S3Client,
	PutObjectCommand,
	GetObjectCommand,
	ListObjectsV2Command,
	DeleteObjectCommand,
	CopyObjectCommand,
	HeadObjectCommand,
} from '@aws-sdk/client-s3';

@Injectable()
export class S3Service {
	private s3Client: S3Client;

	constructor() {
		this.s3Client = new S3Client({
			region: process.env['AWS_REGION'] || 'us-east-1',
		});
	}

	async uploadFile(
		bucket: string,
		key: string,
		body: Buffer,
		metadata?: Record<string, string>,
	): Promise<void> {
		const command = new PutObjectCommand({
			Bucket: bucket,
			Key: key,
			Body: body,
			Metadata: metadata,
			ContentType: this.getContentType(key),
		});
		await this.s3Client.send(command);
	}

	async getFile(bucket: string, key: string): Promise<Buffer> {
		const command = new GetObjectCommand({
			Bucket: bucket,
			Key: key,
		});
		const response = await this.s3Client.send(command);
		if (!response.Body) {
			throw new Error('File is empty');
		}
		return Buffer.from(await response.Body.transformToByteArray());
	}

	async listFiles(
		bucket: string,
		prefix?: string,
	): Promise<{ key: string; size: number; lastModified: Date }[]> {
		const command = new ListObjectsV2Command({
			Bucket: bucket,
			Prefix: prefix,
		});
		const response = await this.s3Client.send(command);
		return (response.Contents || [])
			.filter((item): item is { Key: string; Size: number; LastModified: Date } => {
				return (
					!!item.Key && typeof item.Size === 'number' && item.LastModified instanceof Date
				);
			})
			.map((item) => ({
				key: item.Key,
				size: item.Size,
				lastModified: item.LastModified,
			}));
	}

	async deleteFile(bucket: string, key: string): Promise<void> {
		const command = new DeleteObjectCommand({
			Bucket: bucket,
			Key: key,
		});
		await this.s3Client.send(command);
	}

	async copyFile(
		sourceBucket: string,
		sourceKey: string,
		destBucket: string,
		destKey: string,
	): Promise<void> {
		const command = new CopyObjectCommand({
			CopySource: `${sourceBucket}/${sourceKey}`,
			Bucket: destBucket,
			Key: destKey,
		});
		await this.s3Client.send(command);
	}

	async fileExists(bucket: string, key: string): Promise<boolean> {
		try {
			const command = new HeadObjectCommand({
				Bucket: bucket,
				Key: key,
			});
			await this.s3Client.send(command);
			return true;
		} catch (error) {
			if (error instanceof Error && error.name === 'NotFound') {
				return false;
			}
			throw error;
		}
	}

	private getContentType(filename: string): string {
		const ext = filename.split('.').pop()?.toLowerCase() || '';
		const contentTypes: Record<string, string> = {
			png: 'image/png',
			jpg: 'image/jpeg',
			jpeg: 'image/jpeg',
			gif: 'image/gif',
			pdf: 'application/pdf',
			json: 'application/json',
			txt: 'text/plain',
			html: 'text/html',
			csv: 'text/csv',
		};
		return contentTypes[ext] || 'application/octet-stream';
	}
}
