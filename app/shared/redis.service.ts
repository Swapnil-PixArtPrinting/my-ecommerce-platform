import Redis from 'ioredis';
import { Injectable, Logger } from '@nestjs/common';

export interface RedisConfig {
	host: string;
	port: number;
	password?: string;
	database?: number;
	keyPrefix?: string;
}

@Injectable()
export class RedisService {
	private readonly logger = new Logger(RedisService.name);
	private readonly redis: Redis;

	constructor(config: RedisConfig) {
		this.redis = new Redis({
			host: config.host,
			port: config.port,
			password: config.password,
			db: config.database || 0,
			keyPrefix: config.keyPrefix || 'ecommerce:',
			retryDelayOnFailover: 100,
			enableReadyCheck: true,
			maxRetriesPerRequest: 3,
			lazyConnect: true,
			keepAlive: 30000,
			connectionName: 'ecommerce-platform',
		});

		this.redis.on('connect', () => {
			this.logger.log('Redis connected');
		});

		this.redis.on('ready', () => {
			this.logger.log('Redis ready');
		});

		this.redis.on('error', (error) => {
			this.logger.error('Redis error:', error);
		});

		this.redis.on('close', () => {
			this.logger.warn('Redis connection closed');
		});

		this.redis.on('reconnecting', () => {
			this.logger.log('Redis reconnecting');
		});
	}

	async get<T = any>(key: string): Promise<T | null> {
		try {
			const value = await this.redis.get(key);
			return value ? JSON.parse(value) : null;
		} catch (error) {
			this.logger.error(`Failed to get key ${key}:`, error);
			return null;
		}
	}

	async set(key: string, value: any, ttlSeconds?: number): Promise<boolean> {
		try {
			const serializedValue = JSON.stringify(value);
			if (ttlSeconds) {
				await this.redis.setex(key, ttlSeconds, serializedValue);
			} else {
				await this.redis.set(key, serializedValue);
			}
			return true;
		} catch (error) {
			this.logger.error(`Failed to set key ${key}:`, error);
			return false;
		}
	}

	async del(key: string): Promise<boolean> {
		try {
			const result = await this.redis.del(key);
			return result > 0;
		} catch (error) {
			this.logger.error(`Failed to delete key ${key}:`, error);
			return false;
		}
	}

	async exists(key: string): Promise<boolean> {
		try {
			const result = await this.redis.exists(key);
			return result === 1;
		} catch (error) {
			this.logger.error(`Failed to check existence of key ${key}:`, error);
			return false;
		}
	}

	async expire(key: string, ttlSeconds: number): Promise<boolean> {
		try {
			const result = await this.redis.expire(key, ttlSeconds);
			return result === 1;
		} catch (error) {
			this.logger.error(`Failed to set expiration for key ${key}:`, error);
			return false;
		}
	}

	async mget<T = any>(keys: string[]): Promise<(T | null)[]> {
		try {
			const values = await this.redis.mget(...keys);
			return values.map((value) => (value ? JSON.parse(value) : null));
		} catch (error) {
			this.logger.error(`Failed to get multiple keys:`, error);
			return keys.map(() => null);
		}
	}

	async mset(keyValuePairs: Record<string, any>, ttlSeconds?: number): Promise<boolean> {
		try {
			const pipeline = this.redis.pipeline();

			Object.entries(keyValuePairs).forEach(([key, value]) => {
				const serializedValue = JSON.stringify(value);
				if (ttlSeconds) {
					pipeline.setex(key, ttlSeconds, serializedValue);
				} else {
					pipeline.set(key, serializedValue);
				}
			});

			await pipeline.exec();
			return true;
		} catch (error) {
			this.logger.error('Failed to set multiple keys:', error);
			return false;
		}
	}

	async increment(key: string, by: number = 1): Promise<number> {
		try {
			return await this.redis.incrby(key, by);
		} catch (error) {
			this.logger.error(`Failed to increment key ${key}:`, error);
			throw error;
		}
	}

	async decrement(key: string, by: number = 1): Promise<number> {
		try {
			return await this.redis.decrby(key, by);
		} catch (error) {
			this.logger.error(`Failed to decrement key ${key}:`, error);
			throw error;
		}
	}

	async getKeys(pattern: string): Promise<string[]> {
		try {
			return await this.redis.keys(pattern);
		} catch (error) {
			this.logger.error(`Failed to get keys with pattern ${pattern}:`, error);
			return [];
		}
	}

	async flushDatabase(): Promise<boolean> {
		try {
			await this.redis.flushdb();
			return true;
		} catch (error) {
			this.logger.error('Failed to flush database:', error);
			return false;
		}
	}

	async ping(): Promise<boolean> {
		try {
			const result = await this.redis.ping();
			return result === 'PONG';
		} catch (error) {
			this.logger.error('Redis ping failed:', error);
			return false;
		}
	}

	async disconnect(): Promise<void> {
		try {
			await this.redis.quit();
			this.logger.log('Redis disconnected gracefully');
		} catch (error) {
			this.logger.error('Error during Redis disconnect:', error);
		}
	}

	// Session management utilities
	async setSession(sessionId: string, data: any, ttlSeconds: number = 3600): Promise<boolean> {
		return this.set(`session:${sessionId}`, data, ttlSeconds);
	}

	async getSession<T = any>(sessionId: string): Promise<T | null> {
		return this.get<T>(`session:${sessionId}`);
	}

	async deleteSession(sessionId: string): Promise<boolean> {
		return this.del(`session:${sessionId}`);
	}

	// Cache utilities with automatic key generation
	async cacheCustomer(
		customerId: string,
		customerData: any,
		ttlSeconds: number = 1800,
	): Promise<boolean> {
		return this.set(`customer:${customerId}`, customerData, ttlSeconds);
	}

	async getCachedCustomer<T = any>(customerId: string): Promise<T | null> {
		return this.get<T>(`customer:${customerId}`);
	}

	async invalidateCustomerCache(customerId: string): Promise<boolean> {
		return this.del(`customer:${customerId}`);
	}

	async cacheOrder(orderId: string, orderData: any, ttlSeconds: number = 3600): Promise<boolean> {
		return this.set(`order:${orderId}`, orderData, ttlSeconds);
	}

	async getCachedOrder<T = any>(orderId: string): Promise<T | null> {
		return this.get<T>(`order:${orderId}`);
	}

	async invalidateOrderCache(orderId: string): Promise<boolean> {
		return this.del(`order:${orderId}`);
	}

	async cacheCart(
		customerId: string,
		cartData: any,
		ttlSeconds: number = 7200,
	): Promise<boolean> {
		return this.set(`cart:${customerId}`, cartData, ttlSeconds);
	}

	async getCachedCart<T = any>(customerId: string): Promise<T | null> {
		return this.get<T>(`cart:${customerId}`);
	}

	async invalidateCartCache(customerId: string): Promise<boolean> {
		return this.del(`cart:${customerId}`);
	}
}
