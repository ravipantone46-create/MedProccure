# API Examples

Use these examples from the frontend with `fetch`, Axios, or React Query.

## Products

```ts
const products = await fetch('http://localhost:8080/api/products').then((res) => res.json())
const diagnostic = await fetch('http://localhost:8080/api/products?category=Diagnostic%20Equipment').then((res) => res.json())
const searched = await fetch('http://localhost:8080/api/products?search=monitor').then((res) => res.json())
```

## Register

```ts
await fetch('http://localhost:8080/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Dr. John Doe',
    email: 'john@hospital.com',
    company: 'Hospital Name',
    password: 'password123',
  }),
})
```

## Login

```ts
await fetch('http://localhost:8080/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@hospital.com',
    password: 'password123',
  }),
})
```

## Contact

```ts
await fetch('http://localhost:8080/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@hospital.com',
    phone: '+1 (555) 000-0000',
    company: 'Hospital Name',
    subject: 'quote',
    message: 'Please send a quote for oxygen concentrators.',
  }),
})
```

## Cart

```ts
await fetch('http://localhost:8080/api/cart', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@hospital.com',
    productId: 1,
    quantity: 2,
  }),
})

const cart = await fetch('http://localhost:8080/api/cart?email=john@hospital.com').then((res) => res.json())
```

## Favorites

```ts
await fetch('http://localhost:8080/api/favorites', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@hospital.com',
    productId: 1,
  }),
})
```
