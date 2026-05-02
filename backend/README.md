# MedPro Backend

Spring Boot backend for the existing Vite/React MedPro frontend.

## Requirements

- Java 8 or newer
- Maven 3.6+
- MySQL 8+

Create a database user/schema before running, or let the default JDBC URL create the `medpro` schema if your user has permission:

```sql
CREATE DATABASE IF NOT EXISTS medpro;
```

## Run

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:8080`.

By default the backend connects to MySQL with:

- JDBC URL: `jdbc:mysql://localhost:3306/medpro?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
- User: `root`
- Password: blank

You can override those values without editing code:

```bash
DB_URL=jdbc:mysql://localhost:3306/medpro DB_USERNAME=root DB_PASSWORD=your_password mvn spring-boot:run
```

## Main Endpoints

- `GET /api/health`
- `GET /api/products?category=Diagnostic Equipment&search=monitor`
- `GET /api/products/{id}`
- `POST /api/products`
- `GET /api/categories`
- `GET /api/categories/{id}`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/contact`
- `GET /api/cart?email=user@hospital.com`
- `POST /api/cart`
- `PATCH /api/cart/{id}`
- `DELETE /api/cart/{id}`
- `GET /api/favorites?email=user@hospital.com`
- `POST /api/favorites`
- `DELETE /api/favorites/{id}`

The backend allows CORS from Vite defaults: `http://localhost:5173`, `http://127.0.0.1:5173`, and `http://localhost:8081`.
