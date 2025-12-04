import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private apiUrl = 'http://localhost:8080/api/v1/users';

    private currentUser: User | null = JSON.parse(
        localStorage.getItem('user') || 'null'
    );

    constructor(private http: HttpClient) { }

    // ✅ SAFE GETTER (ALWAYS WORKS)
    get getCurrentUser(): User | null {
        return this.currentUser;
    }

    // ✅ LOGIN
    login(email: string, password: string): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/login`, { email, password }).pipe(
            tap((user) => {
                this.currentUser = user;
                localStorage.setItem('user', JSON.stringify(user)); // ✅ SAVE
            })
        );
    }

    // ✅ SIGNUP
    signup(name: string, age: number, email: string, password: string): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/register`, { name, age, email, password }).pipe(
            tap((user) => {
                this.currentUser = user;
                localStorage.setItem('user', JSON.stringify(user)); // ✅ SAVE
            })
        );
    }

    // ✅ LOGOUT
    logout() {
        this.currentUser = null;
        localStorage.removeItem('user'); // ✅ CLEAR
    }
}
