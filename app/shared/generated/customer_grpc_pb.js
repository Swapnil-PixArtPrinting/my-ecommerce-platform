// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var customer_pb = require('./customer_pb.js');

function serialize_customer_CreateCustomerRequest(arg) {
	if (!(arg instanceof customer_pb.CreateCustomerRequest)) {
		throw new Error('Expected argument of type customer.CreateCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_CreateCustomerRequest(buffer_arg) {
	return customer_pb.CreateCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_CreateCustomerResponse(arg) {
	if (!(arg instanceof customer_pb.CreateCustomerResponse)) {
		throw new Error('Expected argument of type customer.CreateCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_CreateCustomerResponse(buffer_arg) {
	return customer_pb.CreateCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_DeleteCustomerRequest(arg) {
	if (!(arg instanceof customer_pb.DeleteCustomerRequest)) {
		throw new Error('Expected argument of type customer.DeleteCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_DeleteCustomerRequest(buffer_arg) {
	return customer_pb.DeleteCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_DeleteCustomerResponse(arg) {
	if (!(arg instanceof customer_pb.DeleteCustomerResponse)) {
		throw new Error('Expected argument of type customer.DeleteCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_DeleteCustomerResponse(buffer_arg) {
	return customer_pb.DeleteCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_GetCustomerByEmailRequest(arg) {
	if (!(arg instanceof customer_pb.GetCustomerByEmailRequest)) {
		throw new Error('Expected argument of type customer.GetCustomerByEmailRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_GetCustomerByEmailRequest(buffer_arg) {
	return customer_pb.GetCustomerByEmailRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_GetCustomerRequest(arg) {
	if (!(arg instanceof customer_pb.GetCustomerRequest)) {
		throw new Error('Expected argument of type customer.GetCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_GetCustomerRequest(buffer_arg) {
	return customer_pb.GetCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_GetCustomerResponse(arg) {
	if (!(arg instanceof customer_pb.GetCustomerResponse)) {
		throw new Error('Expected argument of type customer.GetCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_GetCustomerResponse(buffer_arg) {
	return customer_pb.GetCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_UpdateCustomerRequest(arg) {
	if (!(arg instanceof customer_pb.UpdateCustomerRequest)) {
		throw new Error('Expected argument of type customer.UpdateCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_UpdateCustomerRequest(buffer_arg) {
	return customer_pb.UpdateCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_UpdateCustomerResponse(arg) {
	if (!(arg instanceof customer_pb.UpdateCustomerResponse)) {
		throw new Error('Expected argument of type customer.UpdateCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_UpdateCustomerResponse(buffer_arg) {
	return customer_pb.UpdateCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_ValidateCustomerRequest(arg) {
	if (!(arg instanceof customer_pb.ValidateCustomerRequest)) {
		throw new Error('Expected argument of type customer.ValidateCustomerRequest');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_ValidateCustomerRequest(buffer_arg) {
	return customer_pb.ValidateCustomerRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_customer_ValidateCustomerResponse(arg) {
	if (!(arg instanceof customer_pb.ValidateCustomerResponse)) {
		throw new Error('Expected argument of type customer.ValidateCustomerResponse');
	}
	return Buffer.from(arg.serializeBinary());
}

function deserialize_customer_ValidateCustomerResponse(buffer_arg) {
	return customer_pb.ValidateCustomerResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

var CustomerServiceService = (exports.CustomerServiceService = {
	getCustomer: {
		path: '/customer.CustomerService/GetCustomer',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.GetCustomerRequest,
		responseType: customer_pb.GetCustomerResponse,
		requestSerialize: serialize_customer_GetCustomerRequest,
		requestDeserialize: deserialize_customer_GetCustomerRequest,
		responseSerialize: serialize_customer_GetCustomerResponse,
		responseDeserialize: deserialize_customer_GetCustomerResponse,
	},
	getCustomerByEmail: {
		path: '/customer.CustomerService/GetCustomerByEmail',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.GetCustomerByEmailRequest,
		responseType: customer_pb.GetCustomerResponse,
		requestSerialize: serialize_customer_GetCustomerByEmailRequest,
		requestDeserialize: deserialize_customer_GetCustomerByEmailRequest,
		responseSerialize: serialize_customer_GetCustomerResponse,
		responseDeserialize: deserialize_customer_GetCustomerResponse,
	},
	createCustomer: {
		path: '/customer.CustomerService/CreateCustomer',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.CreateCustomerRequest,
		responseType: customer_pb.CreateCustomerResponse,
		requestSerialize: serialize_customer_CreateCustomerRequest,
		requestDeserialize: deserialize_customer_CreateCustomerRequest,
		responseSerialize: serialize_customer_CreateCustomerResponse,
		responseDeserialize: deserialize_customer_CreateCustomerResponse,
	},
	updateCustomer: {
		path: '/customer.CustomerService/UpdateCustomer',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.UpdateCustomerRequest,
		responseType: customer_pb.UpdateCustomerResponse,
		requestSerialize: serialize_customer_UpdateCustomerRequest,
		requestDeserialize: deserialize_customer_UpdateCustomerRequest,
		responseSerialize: serialize_customer_UpdateCustomerResponse,
		responseDeserialize: deserialize_customer_UpdateCustomerResponse,
	},
	deleteCustomer: {
		path: '/customer.CustomerService/DeleteCustomer',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.DeleteCustomerRequest,
		responseType: customer_pb.DeleteCustomerResponse,
		requestSerialize: serialize_customer_DeleteCustomerRequest,
		requestDeserialize: deserialize_customer_DeleteCustomerRequest,
		responseSerialize: serialize_customer_DeleteCustomerResponse,
		responseDeserialize: deserialize_customer_DeleteCustomerResponse,
	},
	validateCustomer: {
		path: '/customer.CustomerService/ValidateCustomer',
		requestStream: false,
		responseStream: false,
		requestType: customer_pb.ValidateCustomerRequest,
		responseType: customer_pb.ValidateCustomerResponse,
		requestSerialize: serialize_customer_ValidateCustomerRequest,
		requestDeserialize: deserialize_customer_ValidateCustomerRequest,
		responseSerialize: serialize_customer_ValidateCustomerResponse,
		responseDeserialize: deserialize_customer_ValidateCustomerResponse,
	},
});

exports.CustomerServiceClient = grpc.makeGenericClientConstructor(
	CustomerServiceService,
	'CustomerService',
);
