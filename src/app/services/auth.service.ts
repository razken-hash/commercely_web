import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private apiUrl = 'http://localhost:8080/api/v1/users';
    currentUser: any = null;

    constructor(private http: HttpClient) { }

    // Getter
    get getCurrentUser() {
        return this.currentUser;
    }

    // LOGIN → Returns Observable
    login(email: string, password: string): Observable<any> {
        const body = { email, password };

        console.log('AuthService login called with', body);

        return this.http.post(`${this.apiUrl}/login`, body).pipe(
            tap((user: any) => {
                console.log('Login successful, user:', user);
                this.currentUser = user; // Store user
            })
        );
    }

    // SIGNUP → Returns Observable
    signup(name: string, age: number, email: string, password: string): Observable<any> {
        const body = { name, age, email, password };

        return this.http.post(`${this.apiUrl}/register`, body).pipe(
            tap((user: any) => {
                this.currentUser = user; // Store user
            })
        );
    }

    logout() {
        this.currentUser = null;
    }
}
