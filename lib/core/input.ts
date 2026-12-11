export default class Input {
  private readonly keys = Array.from({ length: 255 }, () => false);
  private readonly keyDownHandler = (event: KeyboardEvent) => this.handleKeyDown(event);
  private readonly keyUpHandler = (event: KeyboardEvent) => this.handleKeyUp(event);

  public isKeyPressed(keyCode: number): boolean {
    return this.keys[keyCode];
  }

  public registerListener(): void {
    document.addEventListener('keydown', this.keyDownHandler);
    document.addEventListener('keyup', this.keyUpHandler);
  }

  public removeListener(): void {
    document.removeEventListener('keydown', this.keyDownHandler);
    document.removeEventListener('keyup', this.keyUpHandler);
  }

  private handleKeyDown(event: KeyboardEvent): void {
    this.keys[event.keyCode] = true;
    if (event.key !== 'Escape') event.preventDefault();
  }

  private handleKeyUp(event: KeyboardEvent): void {
    this.keys[event.keyCode] = false;
    event.preventDefault();
  }

  public destroy(): void {
    this.removeListener();
  }
}
