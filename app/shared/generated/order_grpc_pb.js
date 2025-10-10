// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var order_pb = require('./order_pb.js');

function serialize_order_AddToCartRequest(arg) {
	if (!(arg instanceof order_pb.AddToCartRequest)) {
		throw new Error('Expected argument of type order.AddToCartRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_AddToCartRequest(buffer_arg) {
	return order_pb.AddToCartRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_AddToCartResponse(arg) {
	if (!(arg instanceof order_pb.AddToCartResponse)) {
		throw new Error('Expected argument of type order.AddToCartResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_AddToCartResponse(buffer_arg) {
	return order_pb.AddToCartResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_CancelOrderRequest(arg) {
	if (!(arg instanceof order_pb.CancelOrderRequest)) {
		throw new Error('Expected argument of type order.CancelOrderRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_CancelOrderRequest(buffer_arg) {
	return order_pb.CancelOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_CancelOrderResponse(arg) {
	if (!(arg instanceof order_pb.CancelOrderResponse)) {
		throw new Error('Expected argument of type order.CancelOrderResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_CancelOrderResponse(buffer_arg) {
	return order_pb.CancelOrderResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_ClearCartRequest(arg) {
	if (!(arg instanceof order_pb.ClearCartRequest)) {
		throw new Error('Expected argument of type order.ClearCartRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_ClearCartRequest(buffer_arg) {
	return order_pb.ClearCartRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_ClearCartResponse(arg) {
	if (!(arg instanceof order_pb.ClearCartResponse)) {
		throw new Error('Expected argument of type order.ClearCartResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_ClearCartResponse(buffer_arg) {
	return order_pb.ClearCartResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_CreateOrderRequest(arg) {
	if (!(arg instanceof order_pb.CreateOrderRequest)) {
		throw new Error('Expected argument of type order.CreateOrderRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_CreateOrderRequest(buffer_arg) {
	return order_pb.CreateOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_CreateOrderResponse(arg) {
	if (!(arg instanceof order_pb.CreateOrderResponse)) {
		throw new Error('Expected argument of type order.CreateOrderResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_CreateOrderResponse(buffer_arg) {
	return order_pb.CreateOrderResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetCartRequest(arg) {
	if (!(arg instanceof order_pb.GetCartRequest)) {
		throw new Error('Expected argument of type order.GetCartRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetCartRequest(buffer_arg) {
	return order_pb.GetCartRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetCartResponse(arg) {
	if (!(arg instanceof order_pb.GetCartResponse)) {
		throw new Error('Expected argument of type order.GetCartResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetCartResponse(buffer_arg) {
	return order_pb.GetCartResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetOrderRequest(arg) {
	if (!(arg instanceof order_pb.GetOrderRequest)) {
		throw new Error('Expected argument of type order.GetOrderRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetOrderRequest(buffer_arg) {
	return order_pb.GetOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetOrderResponse(arg) {
	if (!(arg instanceof order_pb.GetOrderResponse)) {
		throw new Error('Expected argument of type order.GetOrderResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetOrderResponse(buffer_arg) {
	return order_pb.GetOrderResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetOrdersByCustomerRequest(arg) {
	if (!(arg instanceof order_pb.GetOrdersByCustomerRequest)) {
		throw new Error('Expected argument of type order.GetOrdersByCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetOrdersByCustomerRequest(buffer_arg) {
	return order_pb.GetOrdersByCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_GetOrdersByCustomerResponse(arg) {
	if (!(arg instanceof order_pb.GetOrdersByCustomerResponse)) {
		throw new Error('Expected argument of type order.GetOrdersByCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_GetOrdersByCustomerResponse(buffer_arg) {
	return order_pb.GetOrdersByCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_RemoveFromCartRequest(arg) {
	if (!(arg instanceof order_pb.RemoveFromCartRequest)) {
		throw new Error('Expected argument of type order.RemoveFromCartRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_RemoveFromCartRequest(buffer_arg) {
	return order_pb.RemoveFromCartRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_RemoveFromCartResponse(arg) {
	if (!(arg instanceof order_pb.RemoveFromCartResponse)) {
		throw new Error('Expected argument of type order.RemoveFromCartResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_RemoveFromCartResponse(buffer_arg) {
	return order_pb.RemoveFromCartResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_UpdateCartItemRequest(arg) {
	if (!(arg instanceof order_pb.UpdateCartItemRequest)) {
		throw new Error('Expected argument of type order.UpdateCartItemRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_UpdateCartItemRequest(buffer_arg) {
	return order_pb.UpdateCartItemRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_UpdateCartItemResponse(arg) {
	if (!(arg instanceof order_pb.UpdateCartItemResponse)) {
		throw new Error('Expected argument of type order.UpdateCartItemResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_UpdateCartItemResponse(buffer_arg) {
	return order_pb.UpdateCartItemResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_UpdateOrderRequest(arg) {
	if (!(arg instanceof order_pb.UpdateOrderRequest)) {
		throw new Error('Expected argument of type order.UpdateOrderRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_UpdateOrderRequest(buffer_arg) {
	return order_pb.UpdateOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_order_UpdateOrderResponse(arg) {
	if (!(arg instanceof order_pb.UpdateOrderResponse)) {
		throw new Error('Expected argument of type order.UpdateOrderResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_order_UpdateOrderResponse(buffer_arg) {
	return order_pb.UpdateOrderResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

var OrderServiceService = (exports.OrderServiceService = {
	getOrder: {
		path: '/order.OrderService/GetOrder',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.GetOrderRequest,
		responseType: order_pb.GetOrderResponse,
		requestSerialize: serialize_order_GetOrderRequest,
		requestDeserialize: deserialize_order_GetOrderRequest,
		responseSerialize: serialize_order_GetOrderResponse,
		responseDeserialize: deserialize_order_GetOrderResponse,
	},
	getOrdersByCustomer: {
		path: '/order.OrderService/GetOrdersByCustomer',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.GetOrdersByCustomerRequest,
		responseType: order_pb.GetOrdersByCustomerResponse,
		requestSerialize: serialize_order_GetOrdersByCustomerRequest,
		requestDeserialize: deserialize_order_GetOrdersByCustomerRequest,
		responseSerialize: serialize_order_GetOrdersByCustomerResponse,
		responseDeserialize: deserialize_order_GetOrdersByCustomerResponse,
	},
	createOrder: {
		path: '/order.OrderService/CreateOrder',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.CreateOrderRequest,
		responseType: order_pb.CreateOrderResponse,
		requestSerialize: serialize_order_CreateOrderRequest,
		requestDeserialize: deserialize_order_CreateOrderRequest,
		responseSerialize: serialize_order_CreateOrderResponse,
		responseDeserialize: deserialize_order_CreateOrderResponse,
	},
	updateOrder: {
		path: '/order.OrderService/UpdateOrder',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.UpdateOrderRequest,
		responseType: order_pb.UpdateOrderResponse,
		requestSerialize: serialize_order_UpdateOrderRequest,
		requestDeserialize: deserialize_order_UpdateOrderRequest,
		responseSerialize: serialize_order_UpdateOrderResponse,
		responseDeserialize: deserialize_order_UpdateOrderResponse,
	},
	cancelOrder: {
		path: '/order.OrderService/CancelOrder',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.CancelOrderRequest,
		responseType: order_pb.CancelOrderResponse,
		requestSerialize: serialize_order_CancelOrderRequest,
		requestDeserialize: deserialize_order_CancelOrderRequest,
		responseSerialize: serialize_order_CancelOrderResponse,
		responseDeserialize: deserialize_order_CancelOrderResponse,
	},
	getCart: {
		path: '/order.OrderService/GetCart',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.GetCartRequest,
		responseType: order_pb.GetCartResponse,
		requestSerialize: serialize_order_GetCartRequest,
		requestDeserialize: deserialize_order_GetCartRequest,
		responseSerialize: serialize_order_GetCartResponse,
		responseDeserialize: deserialize_order_GetCartResponse,
	},
	addToCart: {
		path: '/order.OrderService/AddToCart',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.AddToCartRequest,
		responseType: order_pb.AddToCartResponse,
		requestSerialize: serialize_order_AddToCartRequest,
		requestDeserialize: deserialize_order_AddToCartRequest,
		responseSerialize: serialize_order_AddToCartResponse,
		responseDeserialize: deserialize_order_AddToCartResponse,
	},
	removeFromCart: {
		path: '/order.OrderService/RemoveFromCart',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.RemoveFromCartRequest,
		responseType: order_pb.RemoveFromCartResponse,
		requestSerialize: serialize_order_RemoveFromCartRequest,
		requestDeserialize: deserialize_order_RemoveFromCartRequest,
		responseSerialize: serialize_order_RemoveFromCartResponse,
		responseDeserialize: deserialize_order_RemoveFromCartResponse,
	},
	updateCartItem: {
		path: '/order.OrderService/UpdateCartItem',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.UpdateCartItemRequest,
		responseType: order_pb.UpdateCartItemResponse,
		requestSerialize: serialize_order_UpdateCartItemRequest,
		requestDeserialize: deserialize_order_UpdateCartItemRequest,
		responseSerialize: serialize_order_UpdateCartItemResponse,
		responseDeserialize: deserialize_order_UpdateCartItemResponse,
	},
	clearCart: {
		path: '/order.OrderService/ClearCart',
		requestStream: false,
		responseStream: false,
		requestType: order_pb.ClearCartRequest,
		responseType: order_pb.ClearCartResponse,
		requestSerialize: serialize_order_ClearCartRequest,
		requestDeserialize: deserialize_order_ClearCartRequest,
		responseSerialize: serialize_order_ClearCartResponse,
		responseDeserialize: deserialize_order_ClearCartResponse,
	},
});

exports.OrderServiceClient = grpc.makeGenericClientConstructor(OrderServiceService, 'OrderService');
