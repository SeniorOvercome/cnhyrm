// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export class EventCollector {
  private buf: string[] = [];

  push(evt: string) {
    this.buf.push(evt);
  }

  snapshot(): string[] {
    return [...this.buf];
  }

  flush(): string[] {
    const out = this.buf;
    this.buf = [];
    return out;
  }

  clear() {
    this.buf = [];
  }
}

