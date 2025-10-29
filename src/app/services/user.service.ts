import {inject, Injectable} from '@angular/core';
import {catchError, Observable, throwError} from 'rxjs';
import {User} from '@app/interfaces/models/user';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http: HttpClient = inject(HttpClient);

  public list(): Observable<User[]> {
    return this.http.get<User[]>('/api/users', {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  public show(userId: number): Observable<User> {
    return this.http.get<User>(`/api/users/${userId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .pipe(
        catchError(err => {
          return throwError(() => err)
        })
      )
      ;
  }

  public create(firstname: string, lastname: string): Observable<User> {
    return this.http.post<User>('/api/users', {
      firstname,
      lastname
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  public update(userId: number, firstname: string, lastname: string): Observable<User> {
    return this.http.put<User>(`/api/users/${userId}`, {
      firstname,
      lastname
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  public delete(userId: number): Observable<void> {
    return this.http.delete<void>(`/api/users/${userId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
