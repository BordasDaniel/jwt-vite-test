import {describe, test, expect} from 'bun:test';
import {render, fireEvent} from '@testing-library/react';
import {App} from './App';

describe('App komponens tesztelése', () => {
    test('Ki kellene renderelni a username és password mezőket', () => {
        const {getByLabelText} = render(<App />);
        
        expect(getByLabelText(/Username/i)).toBeInTheDocument();
        expect(getByLabelText(/Password/i)).toBeInTheDocument();
    });

    test('engedélyezni kell az űrlapmezők bevitelét', () => {
        const {getByLabelText} = render(<App />);
        
        const usernameInput = getByLabelText(/Username/i);
        const passwordInput = getByLabelText(/Password/i);

        fireEvent.change(usernameInput, { target: { value: 'user' } });
        fireEvent.change(passwordInput, { target: { value: 'password' } });

        expect(usernameInput.value).toBe('user');
        expect(passwordInput.value).toBe('password');
    });

});