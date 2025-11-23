import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EngineerService } from '../../services/engineer.service';
import { Engineer } from '../../models/engineer';

@Component({
  selector: 'app-engineer-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './engineer-register.component.html'
})
export class EngineerRegisterComponent implements OnInit {
  engineerForm: FormGroup;
  isEditMode = false;
  engineerId?: number;
  loading = false;
  error = '';

  // スキルレベルの選択肢
  skillLevels = ['初級', '中級', '上級', 'エキスパート'];

  constructor(
    private fb: FormBuilder,
    private engineerService: EngineerService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // フォームの初期化
    this.engineerForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      department: ['', [Validators.required, Validators.maxLength(100)]],
      project: ['待機中', Validators.maxLength(20)],
      skillLevel: [''],
      yearsOfExperience: [null, [Validators.min(0)]],
      note: ['']
    });
  }

  ngOnInit(): void {
    // URLからIDを取得（編集モードの場合）
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.isEditMode = true;
      this.engineerId = +id;
      this.loadEngineer(this.engineerId);
    }
  }

  // エンジニアデータの読み込み（編集時）
  loadEngineer(id: number): void {
    this.loading = true;
    this.engineerService.getById(id).subscribe({
      next: (engineer) => {
        console.log('読み込んだエンジニア:', engineer);
        this.engineerForm.patchValue({
          name: engineer.name,
          department: engineer.department,
          project: engineer.project,
          skillLevel: engineer.skillLevel,
          yearsOfExperience: engineer.yearsOfExperience,
          note: engineer.note
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('読込エラー:', err);
        this.error = 'データの読み込みに失敗しました';
        this.loading = false;
      }
    });
  }

  // フォーム送信
  onSubmit(): void {
    if (this.engineerForm.invalid) {
      this.error = '入力内容を確認してください';
      // すべてのフィールドをタッチ状態にしてエラーを表示
      Object.keys(this.engineerForm.controls).forEach(key => {
        this.engineerForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.error = '';

    const engineer: Engineer = this.engineerForm.value;
    console.log('送信データ:', engineer);

    if (this.isEditMode && this.engineerId) {
      // 更新処理
      this.engineerService.update(this.engineerId, engineer).subscribe({
        next: () => {
          console.log('更新成功');
          alert('更新しました');
          this.router.navigate(['/engineers']);
        },
        error: (err) => {
          console.error('更新エラー:', err);
          this.error = '更新に失敗しました: ' + (err.error?.message || err.message);
          this.loading = false;
        }
      });
    } else {
      // 新規登録処理
      this.engineerService.create(engineer).subscribe({
        next: () => {
          console.log('登録成功');
          alert('登録しました');
          this.router.navigate(['/engineers']);
        },
        error: (err) => {
          console.error('登録エラー:', err);
          this.error = '登録に失敗しました: ' + (err.error?.message || err.message);
          this.loading = false;
        }
      });
    }
  }

  // キャンセル
  cancel(): void {
    if (confirm('入力内容を破棄してもよろしいですか？')) {
      this.router.navigate(['/engineers']);
    }
  }

  // フィールドのエラーチェック
  hasError(fieldName: string): boolean {
    const field = this.engineerForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  // エラーメッセージ取得
  getErrorMessage(fieldName: string): string {
    const field = this.engineerForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'この項目は必須です';
    }
    if (field?.hasError('maxlength')) {
      const maxLength = field.errors?.['maxlength'].requiredLength;
      return `${maxLength}文字以内で入力してください`;
    }
    if (field?.hasError('min')) {
      return '0以上の数値を入力してください';
    }
    
    return '';
  }
}