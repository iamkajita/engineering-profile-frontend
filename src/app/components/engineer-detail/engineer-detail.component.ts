import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EngineerService } from '../../services/engineer.service';
import { Engineer } from '../../models/engineer';

@Component({
  selector: 'app-engineer-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './engineer-detail.component.html'
})
export class EngineerDetailComponent implements OnInit {
  engineer: Engineer | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private engineerService: EngineerService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('取得したID:', id);
    
    if (id) {
      this.loadEngineer(+id);
    } else {
      this.error = 'エンジニアIDが指定されていません';
      this.loading = false;
    }
  }

  loadEngineer(id: number): void {
    this.engineerService.getById(id).subscribe({
      next: (data) => {
        console.log('取得したデータ:', data);
        this.engineer = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('データ取得エラー:', err);
        this.error = 'データの取得に失敗しました';
        this.loading = false;
      }
    });
  }
  
  editEngineer(): void {
    if (this.engineer?.id) {
      this.router.navigate(['/engineers', this.engineer.id, 'edit']);
    }
  }

  deleteEngineer(): void {
    if (this.engineer?.id && confirm('本当に削除しますか？')) {
      this.engineerService.delete(this.engineer.id).subscribe({
        next: () => {
          alert('削除しました');
          this.router.navigate(['/engineers']);
        },
        error: (err) => {
          console.error('削除エラー:', err);
          this.error = '削除に失敗しました';
        }
      });
    }
  }
}