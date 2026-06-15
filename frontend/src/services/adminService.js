import API from './api';

const adminService = {
    getStats: () => API.get('/admin/dashboard'),
    getUsers: () => API.get('/admin/users'),
    updateUserRole: (id, role) => API.put(`/admin/users/${id}/role`, { role }),
    getTransactions: () => API.get('/admin/transactions'),
};

export default adminService;
