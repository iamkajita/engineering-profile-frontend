import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  // styleUrl: './menu.component.css' 今回はシンプルなサイトを作成するためスタイルシートは作らない
})
export class MenuComponent {
}