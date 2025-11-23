import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Engineer } from '../models/engineer';

@Injectable({
  providedIn: 'root'
})
export class EngineerService {
  private apiUrl = 'http://localhost:8080/api/engineers';

  constructor(private http: HttpClient) { }

  // 全件取得
  getAll(): Observable<Engineer[]> {
    return this.http.get<Engineer[]>(this.apiUrl);
  }

  // ID指定取得
  getById(id: number): Observable<Engineer> {
    return this.http.get<Engineer>(`${this.apiUrl}/${id}`);
  }

  // 登録
  create(engineer: Engineer): Observable<Engineer> {
    return this.http.post<Engineer>(this.apiUrl, engineer);
  }

  // 更新
  update(id: number, engineer: Engineer): Observable<Engineer> {
    return this.http.put<Engineer>(`${this.apiUrl}/${id}`, engineer);
  }

  // 削除
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}