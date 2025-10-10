import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { join } from 'path';

export interface GrpcConfig {
	host: string;
	port: number;
	packageName: string;
	protoPath: string;
}

@Injectable()
export class GrpcClientService implements OnModuleDestroy {
	private readonly logger = new Logger(GrpcClientService.name);
	private client: any;
	private readonly config: GrpcConfig;

	constructor(config: GrpcConfig) {
		this.config = config;
		this.initializeClient();
	}

	private async initializeClient(): Promise<void> {
		try {
			// Load the proto file
			const packageDefinition = protoLoader.loadSync(this.config.protoPath, {
				keepCase: true,
				longs: String,
				enums: String,
				defaults: true,
				oneofs: true,
			});

			const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
			const servicePackage = protoDescriptor[this.config.packageName] as any;

			// Create client instance
			const ServiceConstructor = Object.values(servicePackage)[0] as any;
			this.client = new ServiceConstructor(
				`${this.config.host}:${this.config.port}`,
				grpc.credentials.createInsecure(),
				{
					'grpc.keepalive_time_ms': 30000,
					'grpc.keepalive_timeout_ms': 5000,
					'grpc.keepalive_permit_without_calls': true,
					'grpc.http2.max_pings_without_data': 0,
					'grpc.http2.min_time_between_pings_ms': 10000,
					'grpc.http2.min_ping_interval_without_data_ms': 300000,
				},
			);

			this.logger.log(
				`gRPC client initialized for ${this.config.packageName} at ${this.config.host}:${this.config.port}`,
			);
		} catch (error) {
			this.logger.error('Failed to initialize gRPC client:', error);
			throw error;
		}
	}

	getClient(): any {
		if (!this.client) {
			throw new Error('gRPC client not initialized');
		}
		return this.client;
	}

	async call<T>(method: string, request: any): Promise<T> {
		return new Promise((resolve, reject) => {
			if (!this.client || !this.client[method]) {
				reject(new Error(`Method ${method} not found on gRPC client`));
				return;
			}

			this.client[method](request, (error: any, response: T) => {
				if (error) {
					this.logger.error(`gRPC call failed for method ${method}:`, error);
					reject(error);
				} else {
					resolve(response);
				}
			});
		});
	}

	async callWithTimeout<T>(method: string, request: any, timeoutMs: number = 5000): Promise<T> {
		return Promise.race([
			this.call<T>(method, request),
			new Promise<never>((_, reject) =>
				setTimeout(
					() => reject(new Error(`gRPC call timeout for method ${method}`)),
					timeoutMs,
				),
			),
		]);
	}

	onModuleDestroy(): void {
		if (this.client) {
			try {
				this.client.close();
				this.logger.log('gRPC client closed');
			} catch (error) {
				this.logger.error('Error closing gRPC client:', error);
			}
		}
	}
}

@Injectable()
export class GrpcServerService implements OnModuleDestroy {
	private readonly logger = new Logger(GrpcServerService.name);
	private server: grpc.Server;
	private readonly config: GrpcConfig;

	constructor(config: GrpcConfig) {
		this.config = config;
		this.server = new grpc.Server({
			'grpc.keepalive_time_ms': 30000,
			'grpc.keepalive_timeout_ms': 5000,
			'grpc.keepalive_permit_without_calls': true,
			'grpc.http2.max_pings_without_data': 0,
			'grpc.http2.min_time_between_pings_ms': 10000,
			'grpc.http2.min_ping_interval_without_data_ms': 300000,
		});
	}

	async addService(serviceImplementation: any): Promise<void> {
		try {
			// Load the proto file
			const packageDefinition = protoLoader.loadSync(this.config.protoPath, {
				keepCase: true,
				longs: String,
				enums: String,
				defaults: true,
				oneofs: true,
			});

			const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
			const servicePackage = protoDescriptor[this.config.packageName] as any;

			// Get service definition
			const serviceDefinition = Object.values(servicePackage)[0] as any;

			this.server.addService(serviceDefinition.service, serviceImplementation);
			this.logger.log(`gRPC service ${this.config.packageName} added to server`);
		} catch (error) {
			this.logger.error('Failed to add gRPC service:', error);
			throw error;
		}
	}

	async start(): Promise<void> {
		return new Promise((resolve, reject) => {
			const bindAddress = `${this.config.host}:${this.config.port}`;

			this.server.bindAsync(
				bindAddress,
				grpc.ServerCredentials.createInsecure(),
				(error, port) => {
					if (error) {
						this.logger.error('Failed to bind gRPC server:', error);
						reject(error);
						return;
					}

					this.server.start();
					this.logger.log(`gRPC server started on ${bindAddress} (port: ${port})`);
					resolve();
				},
			);
		});
	}

	async stop(): Promise<void> {
		return new Promise((resolve) => {
			this.server.tryShutdown((error) => {
				if (error) {
					this.logger.error('Error during gRPC server shutdown:', error);
					this.server.forceShutdown();
				} else {
					this.logger.log('gRPC server stopped gracefully');
				}
				resolve();
			});
		});
	}

	onModuleDestroy(): void {
		this.stop().catch((error) => {
			this.logger.error('Error stopping gRPC server:', error);
		});
	}
}

// Utility functions for creating gRPC clients and servers
export function createGrpcClient(config: GrpcConfig): GrpcClientService {
	return new GrpcClientService(config);
}

export function createGrpcServer(config: GrpcConfig): GrpcServerService {
	return new GrpcServerService(config);
}

// Health check implementation for gRPC services
export const healthCheckImplementation = {
	check: (call: any, callback: any) => {
		callback(null, { status: 'SERVING' });
	},
	watch: (call: any) => {
		call.write({ status: 'SERVING' });
	},
};
