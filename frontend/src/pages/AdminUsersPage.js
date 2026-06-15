import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Button, Modal, Form } from 'react-bootstrap';
import adminService from '../services/adminService';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminUsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newRole, setNewRole] = useState('USER');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await adminService.getUsers();
                setUsers(data.data.users);
            } catch {
                // handle error
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleUpdateRole = async () => {
        try {
            await adminService.updateUserRole(selectedUser._id, newRole);
            setUsers(users.map((u) => (u._id === selectedUser._id ? { ...u, role: newRole } : u)));
            setShowModal(false);
        } catch {
            // handle error
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Container className="mt-5">
            <h1>User Management</h1>

            <Table striped bordered hover className="mt-4">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Balance</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td><Badge bg={user.role === 'ADMIN' ? 'danger' : 'primary'}>{user.role}</Badge></td>
                            <td>${user.balance?.toFixed(2)}</td>
                            <td>
                                <Button
                                    variant="sm"
                                    onClick={() => {
                                        setSelectedUser(user);
                                        setNewRole(user.role);
                                        setShowModal(true);
                                    }}
                                >
                                    Edit Role
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Update User Role</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Role</Form.Label>
                        <Form.Select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                        </Form.Select>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleUpdateRole}>
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default AdminUsersPage;
