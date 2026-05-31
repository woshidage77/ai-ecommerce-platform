import request from './request'

export const productApi = {
  aiCopy: (name, parameters) =>
    request.post('/ai/product-copy', { product_name: name, parameters }),
  aiSearch: (query) =>
    request.post('/ai/search', { query }),
}

export const orderApi = {
  aiCustomerService: (productInfo, question) =>
    request.post('/ai/customer-service', { product_info: productInfo, question }),
}

export const userApi = {
  login: async (username, password) => {
    return { data: { token: 'demo-token', username } }
  },
}