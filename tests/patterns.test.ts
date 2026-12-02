import test from "node:test";
import assert from "node:assert/strict";
import {
  LightFactory, DarkFactory, ReportBuilder, CsvExporter, LineExporter, Draft, AppConfig,
  OldPayments, PaymentAdapter, EmailChannel, Notification, MenuItem, MenuGroup,
  PlainText, BoldText, ItalicText, CheckoutFacade, IconFactory, ProtectedDocument,
  HandlerChain, CounterAction, NumberExpression, VariableExpression, AddExpression,
  Range, ChatRoom, TextEditor, EventSource, Turnstile, NoDiscount, TenPercentOff,
  Basket, UppercaseImport, Circle, Rectangle, AreaVisitor,
} from "../src/patterns.ts";

test("01 Abstract Factory makes matched component families", () => {
  assert.deepEqual([new LightFactory().button().render(), new LightFactory().field().render()], ["light button", "light field"]);
  assert.deepEqual([new DarkFactory().button().render(), new DarkFactory().field().render()], ["dark button", "dark field"]);
});
test("02 Builder validates and assembles a report", () => {
  assert.throws(() => new ReportBuilder().build(), /title/);
  assert.deepEqual(new ReportBuilder().named("A").add("one").build(), {title:"A", lines:["one"]});
});
test("03 Factory Method selects export format", () => {
  assert.equal(new CsvExporter().export(["a", "b"]), "a,b");
  assert.equal(new LineExporter().export(["a", "b"]), "a\nb");
});
test("04 Prototype clones nested mutable data", () => {
  const original = new Draft("A", ["one"]); const copy = original.clone(); copy.tags.push("two");
  assert.deepEqual(original.tags, ["one"]);
});
test("05 Singleton returns one instance", () => assert.equal(AppConfig.get(), AppConfig.get()));
test("06 Adapter converts pounds to pence", () => assert.equal(new PaymentAdapter(new OldPayments()).payPounds(1.25), "charged:125"));
test("06b Adapter rejects negative and non-finite pounds before charging", () => {
  let charges = 0;
  class SpyPayments extends OldPayments { chargePence(pence: number) { charges++; return super.chargePence(pence); } }
  const adapter = new PaymentAdapter(new SpyPayments());
  for (const bad of [NaN, Infinity, -Infinity, -1, -0.001]) {
    assert.throws(() => adapter.payPounds(bad), { name: "RangeError", message: /finite, non-negative/ }, `should reject ${bad}`);
    assert.equal(charges, 0, `chargePence must not run for ${bad}`);
  }
  assert.equal(adapter.payPounds(0), "charged:0");
  assert.equal(adapter.payPounds(-0), "charged:0");
  assert.equal(charges, 2);
});
test("07 Bridge separates message from transport", () => assert.equal(new Notification(new EmailChannel()).notify("hi"), "email:hi"));
test("08 Composite totals leaves and groups", () => assert.equal(new MenuGroup([new MenuItem(2), new MenuGroup([new MenuItem(3)])]).price(), 5));
test("09 Decorator layers formatting", () => assert.equal(new ItalicText(new BoldText(new PlainText("hi"))).render(), "***hi***"));
test("10 Facade presents checkout result", () => {
  const c = new CheckoutFacade(); assert.equal(c.checkout(10, 1), "order placed"); assert.equal(c.checkout(10, 0), "out of stock");
});
test("11 Flyweight reuses immutable icons", () => {
  const f = new IconFactory(); assert.equal(f.get("save"), f.get("save")); assert.notEqual(f.get("save"), f.get("delete"));
});
test("12 Proxy checks access", () => {
  const p = new ProtectedDocument("secret"); assert.throws(() => p.read("guest"), /forbidden/); assert.equal(p.read("editor"), "secret");
});
test("13 Chain of Responsibility finds a handler", () => {
  const chain = new HandlerChain([r => r.type === "a" ? "A" : undefined, r => r.type === "b" ? "B" : undefined]);
  assert.equal(chain.handle({type:"b"}), "B"); assert.equal(chain.handle({type:"c"}), "unhandled");
});
test("13b Chain of Responsibility stops at the first handler that returns a value, even an empty string", () => {
  let laterCalls = 0;
  const later = () => { laterCalls++; return "LATER"; };
  const emptyFirst = new HandlerChain([() => "", later]);
  assert.equal(emptyFirst.handle({type:"x"}), "");
  assert.equal(laterCalls, 0, "empty string must stop the chain");
  const valueFirst = new HandlerChain([() => undefined, () => "B", later]);
  assert.equal(valueFirst.handle({type:"x"}), "B");
  assert.equal(laterCalls, 0, "a non-empty value must stop the chain");
});
test("14 Command executes and undoes", () => {
  const count = {value:0}; const cmd = new CounterAction(count); cmd.execute(); assert.equal(count.value, 1); cmd.undo(); assert.equal(count.value, 0);
});
test("15 Interpreter evaluates a tiny grammar", () => {
  const expr = new AddExpression(new VariableExpression("x"), new NumberExpression(2));
  assert.equal(expr.eval({x:3}), 5); assert.throws(() => expr.eval({}), /missing/);
});
test("16 Iterator traverses a range", () => assert.deepEqual([...new Range(2, 4)], [2,3,4]));
test("17 Mediator routes between members", () => {
  const room = new ChatRoom(); let received = ""; room.join("a", () => {}); room.join("b", msg => received = msg);
  room.send("a", "b", "hello"); assert.equal(received, "a: hello");
});
test("18 Memento restores a snapshot", () => {
  const editor = new TextEditor("first"); const saved = editor.snapshot(); editor.text = "second"; editor.restore(saved); assert.equal(editor.text, "first");
});
test("19 Observer subscribes and unsubscribes", () => {
  const source = new EventSource<number>(); let total = 0; const unsubscribe = source.subscribe(n => total += n);
  source.emit(3); unsubscribe(); source.emit(4); assert.equal(total, 3);
});
test("20 State changes turnstile behaviour", () => {
  const t = new Turnstile(); assert.equal(t.push(), "blocked"); t.coin(); assert.equal(t.push(), "passed"); assert.equal(t.push(), "blocked");
});
test("21 Strategy swaps pricing", () => {
  assert.equal(new Basket(new NoDiscount()).total(100), 100); assert.equal(new Basket(new TenPercentOff()).total(100), 90);
});
test("22 Template Method fixes workflow order", () => assert.equal(new UppercaseImport().run(" hello "), "HELLO"));
test("23 Visitor calculates across shape types", () => {
  const v = new AreaVisitor(); assert.equal(new Rectangle(2, 3).accept(v), 6); assert.equal(new Circle(1).accept(v), Math.PI);
});
