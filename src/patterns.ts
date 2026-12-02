// Creational patterns: choose how objects are created.
export interface Button { render(): string }
export interface UiFactory { button(): Button; field(): { render(): string } }
export class LightFactory implements UiFactory {
  button(): Button { return { render: () => "light button" }; }
  field() { return { render: () => "light field" }; }
}
export class DarkFactory implements UiFactory {
  button(): Button { return { render: () => "dark button" }; }
  field() { return { render: () => "dark field" }; }
} // Abstract Factory: matching families of UI components.

export class ReportBuilder {
  private title = ""; private lines: string[] = [];
  named(title: string) { this.title = title; return this; }
  add(line: string) { this.lines.push(line); return this; }
  build() { if (!this.title) throw Error("title required"); return { title: this.title, lines: [...this.lines] }; }
} // Builder: assemble a complex value step by step.

export abstract class Exporter {
  protected abstract format(data: string[]): string;
  export(data: string[]) { return this.format(data); }
}
export class CsvExporter extends Exporter { protected format(data: string[]) { return data.join(","); } }
export class LineExporter extends Exporter { protected format(data: string[]) { return data.join("\n"); } }
// Factory Method: subclasses choose the output representation.

export class Draft {
  public title: string; public tags: string[];
  constructor(title: string, tags: string[]) { this.title = title; this.tags = tags; }
  clone() { return new Draft(this.title, [...this.tags]); }
} // Prototype: duplicate without sharing mutable nested state.

export class AppConfig {
  private static instance?: AppConfig;
  public mode: string;
  private constructor(mode: string) { this.mode = mode; }
  static get() { return this.instance ??= new AppConfig("test"); }
} // Singleton: one shared instance; use sparingly because global state complicates tests.

// Structural patterns: compose interfaces and responsibilities.
export class OldPayments { chargePence(pence: number) { return `charged:${pence}`; } }
export class PaymentAdapter {
  private old: OldPayments;
  constructor(old: OldPayments) { this.old = old; }
  payPounds(pounds: number) {
    if (!Number.isFinite(pounds) || pounds < 0) throw new RangeError(`pounds must be a finite, non-negative number; got ${pounds}`);
    return this.old.chargePence(Math.round(pounds * 100));
  }
} // Adapter.

export interface MessageChannel { send(text: string): string }
export class EmailChannel implements MessageChannel { send(text: string) { return `email:${text}`; } }
export class Notification {
  private channel: MessageChannel;
  constructor(channel: MessageChannel) { this.channel = channel; }
  notify(text: string) { return this.channel.send(text); }
} // Bridge: notification abstraction and transport can vary independently.

export interface MenuNode { price(): number }
export class MenuItem implements MenuNode { private amount: number; constructor(amount: number) { this.amount = amount; } price() { return this.amount; } }
export class MenuGroup implements MenuNode {
  private children: MenuNode[];
  constructor(children: MenuNode[]) { this.children = children; }
  price() { return this.children.reduce((sum, child) => sum + child.price(), 0); }
} // Composite: treat a group and a leaf through one interface.

export interface TextView { render(): string }
export class PlainText implements TextView { private text: string; constructor(text: string) { this.text = text; } render() { return this.text; } }
export class BoldText implements TextView { private inner: TextView; constructor(inner: TextView) { this.inner = inner; } render() { return `**${this.inner.render()}**`; } }
export class ItalicText implements TextView { private inner: TextView; constructor(inner: TextView) { this.inner = inner; } render() { return `*${this.inner.render()}*`; } }
// Decorator: add presentation without subclass explosion.

class Inventory { available(stock: number) { return stock > 0; } }
class PaymentService { take(total: number) { return total > 0; } }
class ReceiptService { create() { return "order placed"; } }
export class CheckoutFacade {
  private inventory = new Inventory(); private payment = new PaymentService(); private receipt = new ReceiptService();
  checkout(total: number, stock: number) {
    if (!this.inventory.available(stock)) return "out of stock";
    if (!this.payment.take(total)) return "invalid total";
    return this.receipt.create();
  }
} // Facade: one entry point over several subsystems.

export class IconFactory {
  private cache = new Map<string, Readonly<{ kind: string }>>();
  get(kind: string) {
    let icon = this.cache.get(kind);
    if (!icon) { icon = Object.freeze({ kind }); this.cache.set(kind, icon); }
    return icon;
  }
} // Flyweight: share immutable repeated state.

class RealDocument { constructor(privateContent: string) { this.content = privateContent; } private content: string; read() { return this.content; } }
export class ProtectedDocument {
  private target: RealDocument;
  constructor(content: string) { this.target = new RealDocument(content); }
  read(role: string) { if (role !== "editor") throw Error("forbidden"); return this.target.read(); }
} // Proxy: wrap and control access to a real resource.

// Behavioural patterns: coordinate decisions and requests.
export type Handler = (request: { type: string }) => string | undefined;
export class HandlerChain {
  private handlers: Handler[];
  constructor(handlers: Handler[]) { this.handlers = handlers; }
  handle(request: { type: string }) {
    for (const handler of this.handlers) {
      const result = handler(request);
      if (result !== undefined) return result; // "" is a valid answer; stop here.
    }
    return "unhandled";
  }
} // Chain of Responsibility.

export interface Action { execute(): void; undo(): void }
export class CounterAction implements Action {
  private counter: { value: number };
  constructor(counter: { value: number }) { this.counter = counter; }
  execute() { this.counter.value++; }
  undo() { this.counter.value--; }
} // Command: encapsulate an undoable request.

export interface Expression { eval(context: Record<string, number>): number }
export class NumberExpression implements Expression { private n: number; constructor(n: number) { this.n = n; } eval() { return this.n; } }
export class VariableExpression implements Expression {
  private name: string;
  constructor(name: string) { this.name = name; }
  eval(context: Record<string, number>) { if (!(this.name in context)) throw Error("missing variable"); return context[this.name]!; }
}
export class AddExpression implements Expression {
  private left: Expression; private right: Expression;
  constructor(left: Expression, right: Expression) { this.left = left; this.right = right; }
  eval(context: Record<string, number>) { return this.left.eval(context) + this.right.eval(context); }
} // Interpreter: evaluate a deliberately tiny expression grammar.

export class Range implements Iterable<number> {
  private from: number; private to: number;
  constructor(from: number, to: number) { this.from = from; this.to = to; }
  *[Symbol.iterator]() { for (let n = this.from; n <= this.to; n++) yield n; }
} // Iterator: traverse without exposing storage.

export class ChatRoom {
  private members = new Map<string, (text: string) => void>();
  join(name: string, receive: (text: string) => void) { this.members.set(name, receive); }
  send(from: string, to: string, text: string) {
    if (!this.members.has(from)) throw Error("sender absent");
    const receive = this.members.get(to); if (!receive) throw Error("recipient absent");
    receive(`${from}: ${text}`);
  }
} // Mediator: members communicate through one coordinator.

export class TextEditor {
  public text: string;
  constructor(text = "") { this.text = text; }
  snapshot() { return Object.freeze({ text: this.text }); }
  restore(saved: Readonly<{ text: string }>) { this.text = saved.text; }
} // Memento: save and restore state without exposing mutable internals.

export class EventSource<T> {
  private listeners = new Set<(value: T) => void>();
  subscribe(listener: (value: T) => void) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
  emit(value: T) { for (const listener of this.listeners) listener(value); }
} // Observer.

interface TurnstileState { coin(gate: Turnstile): void; push(gate: Turnstile): string }
class LockedState implements TurnstileState {
  coin(gate: Turnstile) { gate.setState(new UnlockedState()); }
  push() { return "blocked"; }
}
class UnlockedState implements TurnstileState {
  coin() {} // A second coin is ignored in this small example.
  push(gate: Turnstile) { gate.setState(new LockedState()); return "passed"; }
}
export class Turnstile {
  private state: TurnstileState = new LockedState();
  setState(state: TurnstileState) { this.state = state; }
  coin() { this.state.coin(this); }
  push() { return this.state.push(this); }
} // State: delegate behaviour to state objects that perform transitions.

export interface PricingStrategy { total(base: number): number }
export class NoDiscount implements PricingStrategy { total(base: number) { return base; } }
export class TenPercentOff implements PricingStrategy { total(base: number) { return base * 0.9; } }
export class Basket {
  private pricing: PricingStrategy;
  constructor(pricing: PricingStrategy) { this.pricing = pricing; }
  total(base: number) { return this.pricing.total(base); }
} // Strategy: interchangeable calculation.

export abstract class ImportJob {
  run(input: string) { const cleaned = this.clean(input); return this.store(cleaned); }
  protected clean(input: string) { return input.trim(); }
  protected abstract store(input: string): string;
}
export class UppercaseImport extends ImportJob { protected store(input: string) { return input.toUpperCase(); } }
// Template Method: fixed workflow with a subclass step.

export interface Shape { accept(visitor: ShapeVisitor): number }
export class Circle implements Shape { public radius: number; constructor(radius: number) { this.radius = radius; } accept(v: ShapeVisitor) { return v.circle(this); } }
export class Rectangle implements Shape { public width: number; public height: number; constructor(width: number, height: number) { this.width = width; this.height = height; } accept(v: ShapeVisitor) { return v.rectangle(this); } }
export interface ShapeVisitor { circle(c: Circle): number; rectangle(r: Rectangle): number }
export class AreaVisitor implements ShapeVisitor {
  circle(c: Circle) { return Math.PI * c.radius ** 2; }
  rectangle(r: Rectangle) { return r.width * r.height; }
} // Visitor: add an operation to a stable set of element types.
