import Router from '../Router.js';

export const getUsers = () => {
	const ls = localStorage.getItem('users');
	return ls ? JSON.parse(ls) : [];
}

export const saveUsers = users => {
	localStorage.setItem('users', JSON.stringify(users));
}

export const getUser = (email) => {
	const users = getUsers();
	return users.find(user => user.email === email.value);
}

export const logUser = (user) => {
	localStorage.setItem('user', JSON.stringify(user));
	location.hash = '#/';
	Router.refresh('#/');
}

export const deleteUser = email => {
	const users = getUsers();
	const newUsers = users.filter(user => user.email != email);
	localStorage.setItem('users', JSON.stringify(newUsers));
	localStorage.setItem('user', null);
	location.hash = '#/login';
	Router.refresh('#/login');
}