// Auto-generated index file for gRPC proto files
// This file provides easier imports for generated proto code

try {
	const customerProto = require('./customer_pb');
	const customerGrpc = require('./customer_grpc_pb');
	const orderProto = require('./order_pb');
	const orderGrpc = require('./order_grpc_pb');

	module.exports = {
		customer: {
			proto: customerProto,
			grpc: customerGrpc,
		},
		order: {
			proto: orderProto,
			grpc: orderGrpc,
		},
	};
} catch (error) {
	console.warn('Some proto files may not be generated yet:', error.message);
	module.exports = {};
}
