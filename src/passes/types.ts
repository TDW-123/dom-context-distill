export interface DistillPass {
  readonly name: string;
  readonly description: string;
  run(html: string): string;
}
