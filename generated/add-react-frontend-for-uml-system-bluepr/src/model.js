// Domain model derived from the UML System Blueprint.

let seq = 1;
export const nextId = (prefix) => `${prefix}-${seq++}`;

export class Customer {
  constructor(name, email) {
    this.id = nextId('C');
    this.name = name;
    this.email = email;
  }
}

export class Product {
  constructor(name, price) {
    this.id = nextId('P');
    this.name = name;
    this.price = Number(price);
  }
}

export class OrderLine {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }
  get subtotal() {
    return this.product.price * this.quantity;
  }
}

export class Order {
  constructor(customer) {
    this.id = nextId('O');
    this.customer = customer;
    this.lines = [];
    this.status = 'OPEN';
    this.payment = null;
  }
  addLine(product, quantity) {
    if (this.status !== 'OPEN') throw new Error('Order is not open');
    const existing = this.lines.find((l) => l.product.id === product.id);
    if (existing) existing.quantity += quantity;
    else this.lines.push(new OrderLine(product, quantity));
  }
  removeLine(productId) {
    if (this.status !== 'OPEN') throw new Error('Order is not open');
    this.lines = this.lines.filter((l) => l.product.id !== productId);
  }
  get total() {
    return this.lines.reduce((sum, l) => sum + l.subtotal, 0);
  }
  pay(provider) {
    if (this.status !== 'OPEN') throw new Error('Order already processed');
    if (this.lines.length === 0) throw new Error('Order has no lines');
    const payment = new Payment(this, this.total, provider);
    payment.process();
    this.payment = payment;
    this.status = payment.status === 'COMPLETED' ? 'PAID' : 'OPEN';
    return payment;
  }
}

export class Payment {
  constructor(order, amount, provider) {
    this.id = nextId('PAY');
    this.order = order;
    this.amount = amount;
    this.provider = provider;
    this.status = 'PENDING';
    this.reference = null;
  }
  process() {
    const result = this.provider.charge(this.amount, this.order.customer);
    this.status = result.success ? 'COMPLETED' : 'FAILED';
    this.reference = result.reference;
  }
}

// PaymentProvider interface: implementors must provide `name` and `charge(amount, customer)`.
export class PaymentProvider {
  get name() {
    throw new Error('PaymentProvider.name not implemented');
  }
  charge() {
    throw new Error('PaymentProvider.charge not implemented');
  }
}

export class MockCardProvider extends PaymentProvider {
  get name() {
    return 'Card (mock)';
  }
  charge(amount) {
    // Declines charges above 1000 to demonstrate failure.
    const success = amount <= 1000;
    return { success, reference: success ? nextId('CARD') : null };
  }
}

export class MockInvoiceProvider extends PaymentProvider {
  get name() {
    return 'Invoice (mock)';
  }
  charge() {
    return { success: true, reference: nextId('INV') };
  }
}
