import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EngineerService } from '../../services/engineer.service';
import { Engineer } from '../../models/engineer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-engineer-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './engineer-list.component.html',
  // styleUrl: './engineer-list.component.css'// styleUrl: './engineer-list.component.css' シンプルさを保つため不要とする
})
export class EngineerListComponent implements OnInit {
  engineers: Engineer[] = [];
  loading = true;
  error = '';
  
  constructor(
    private engineerService: EngineerService,
    private router: Router  // ← Router を追加
  ) {}

  ngOnInit(): void {
    this.loadEngineers();
  }

  loadEngineers(): void {
    this.engineerService.getAll().subscribe({
      next: (data) => {
        this.engineers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'データの取得に失敗しました';
        this.loading = false;
        console.error(err);
      }
    });
  }
  
  // 詳細画面へ遷移
   detailEngineer(id: number): void {  // ← 引数を追加
     this.router.navigate(['/engineers', id, 'detail']);
   }

   // 編集画面へ遷移
   editEngineer(id: number): void {  // ← 引数を追加
     this.router.navigate(['/engineers', id, 'edit']);
   }

  deleteEngineer(id: number): void {
    if (confirm('本当に削除しますか？')) {
      this.engineerService.delete(id).subscribe({
        next: () => {
          this.loadEngineers();
        },
        error: (err) => {
          this.error = '削除に失敗しました';
          console.error(err);
        }
      });
    }
  }
}