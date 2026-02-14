import { writable } from 'svelte/store';

const getInitialAuth = () => {
	if (typeof localStorage !== 'undefined') {
		return JSON.parse(localStorage.getItem('auth') || 'null');
	}
	return null;
};

export const auth = writable<{ token: string; user: any } | null>(getInitialAuth());

if (typeof localStorage !== 'undefined') {
	auth.subscribe((value) => localStorage.setItem('auth', JSON.stringify(value)));
}

export const cart = writable<any[]>([]);
export const loading = writable<boolean>(false);
