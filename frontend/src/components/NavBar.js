import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const NavBar = () => {
    const { user, logout } = useContext(AuthContext);

    const handleLogout = async () => {
        await logout();
        window.location.href = '/login';
    };

    return (
        <Navbar bg="dark" expand="lg" sticky="top" className="shadow-sm">
            <Container>
                <LinkContainer to="/">
                    <Navbar.Brand className="fw-bold">📈 TradePro</Navbar.Brand>
                </LinkContainer>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        {user ? (
                            <>
                                <LinkContainer to="/dashboard">
                                    <Nav.Link>Dashboard</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/stocks">
                                    <Nav.Link>Stocks</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/portfolio">
                                    <Nav.Link>Portfolio</Nav.Link>
                                </LinkContainer>
                                {user.role === 'ADMIN' && (
                                    <LinkContainer to="/admin">
                                        <Nav.Link>Admin</Nav.Link>
                                    </LinkContainer>
                                )}
                                <Dropdown>
                                    <Dropdown.Toggle as={Nav.Link}>{user.name}</Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <LinkContainer to="/profile">
                                            <Dropdown.Item>Profile</Dropdown.Item>
                                        </LinkContainer>
                                        <Dropdown.Divider />
                                        <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </>
                        ) : (
                            <>
                                <LinkContainer to="/login">
                                    <Nav.Link>Login</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/register">
                                    <Nav.Link>Register</Nav.Link>
                                </LinkContainer>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavBar;
