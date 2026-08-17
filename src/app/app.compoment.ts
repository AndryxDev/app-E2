import { Component, inject, signal } from '@angular/core';
import { GameResult, GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.compoment.html',
  styleUrl: './app.compoment.css',
})
export class App {
  private readonly gameService = inject(GameService);

  protected readonly fileName = signal<string | null>(null);
  protected readonly result = signal<GameResult | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly loading = signal(false);

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith('.txt')) {
      this.error.set('Selecciona un archivo con extensión .txt');
      this.result.set(null);
      this.fileName.set(null);
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.result.set(null);
    this.fileName.set(file.name);

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const content = reader.result as string;
        const gameResult = this.gameService.calculateFromText(content);
        this.result.set(gameResult);
      } catch (err) {
        this.result.set(null);
        this.error.set(err instanceof Error ? err.message : 'No se pudo procesar el archivo.');
      } finally {
        this.loading.set(false);
      }
    };

    reader.onerror = () => {
      this.loading.set(false);
      this.error.set('Error al leer el archivo.');
    };

    reader.readAsText(file);
  }
}
