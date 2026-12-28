# ComprovaVenda — Sales & Inventory Management MVP

Full-stack web application designed for independent sellers and freelancers operating on informal marketplaces (such as OLX, Facebook Marketplace, and Wallapop). It centralizes sales history, automates net profit tracking (accounting for shipping and packaging costs), and generates printable purchase receipts.

## Problem & Motivation

- **Lack of Transaction History:** Peer-to-peer marketplaces rarely offer structured, permanent sales tracking for independent sellers.
- **No Proof of Purchase:** Sellers without an e-commerce store struggle to issue professional receipts for used or direct-sale items.
- **Unclear Net Margins:** Manual tracking makes it difficult to deduct operational costs (shipping fees, packaging) from gross revenue.

## Features

- **User Authentication** — Registration and login system with password hashing (`password_hash` / `password_verify`) supporting individual and business accounts.
- **Dashboard & Analytics** — Overview of business performance with revenue evolution charts powered by **Chart.js**.
- **Inventory Management** — Create, list, and delete products with pricing, condition, platform, and image metadata backed by MySQL.
- **Sales & Receipts** — Sales history tracking, checkout flow (`registar_venda.html`), and print-ready receipt generation (`recibo.html`).
- **Client & Company Settings** — Dedicated views for client records and fiscal/company configuration.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Chart.js
- **Backend:** PHP (MySQLi, JSON endpoints)
- **Database:** MySQL
- **Design & Modeling:** Figma

## Architecture & Documentation

- **UI/UX Prototype:** [View Interactive Prototype on Figma](https://www.figma.com/design/G9x2AHlm9ut8kRph0obHg5/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=2416-5&p=f&t=M2crllmepTGoNANC-0)
- **Software Engineering Documentation:** [View Project Presentation (PDF)](docs/engenharia%20de%20software.pdf)

### Target Database Model (ER Diagram)
*Note: The current MVP database schema (`database/comprovavenda.sql`) implements the core `utilizadores` and `produtos` tables, while `Cliente` and `Venda` are modeled below for full relational persistence.*

![Entity-Relationship Diagram](docs/er-diagram.png)

### System Flowchart
![System Flowchart](docs/system-flowchart.png)

## Project Structure

```text
comprova-venda/
├── database/
│   └── comprovavenda.sql           # Database schema (produtos & utilizadores tables)
├── docs/
│   ├── engenharia de software.pdf  # Software engineering specification & presentation
│   ├── er-diagram.png              # Target entity-relationship diagram
│   └── system-flowchart.png        # End-to-end user & sales workflow
├── Imagens/                        # Brand logo and static assets
├── index.html                      # Main dashboard with Chart.js analytics
├── login.html                      # Authentication page
├── produtos.html                   # Inventory listing
├── registar_produto.html           # New product form
├── vendas.html                     # Sales history
├── registar_venda.html             # Sale checkout page
├── recibo.html                     # Printable receipt view
├── clientes.html                   # Client directory
├── definicoes.html                 # Company & fiscal settings
├── app.js                          # Frontend logic and API integration
├── style.css                       # Application styling
├── conexao.php                     # MySQL database connection
├── login_utilizador.php            # Login API endpoint
├── registar_utilizador.php         # User registration API endpoint
├── get_produtos.php                # Fetch inventory endpoint
├── add_produto.php                 # Create product endpoint
└── apagar_produto.php              # Delete product endpoint
```

## Running Locally

1. Start a local PHP + MySQL environment (e.g., **MAMP**, **XAMPP**, or local Apache/MySQL).
2. Import `database/comprovavenda.sql` into MySQL (via phpMyAdmin or CLI).
3. Update the database credentials in `conexao.php` if your local MySQL server does not use the default MAMP settings (`localhost`, user `root`, password `root`).
4. Place the project folder inside your local server's web root (e.g., `htdocs/`) and open `login.html` in your browser to create a test account.

## Roadmap

- [ ] Migrate SQL queries to prepared statements (`mysqli::prepare`) and persist `clientes` and `vendas` tables in MySQL.
- [ ] Automate PDF receipt generation and email delivery directly from the backend.
- [ ] Add CSV/Excel export for accounting and monthly profit reports.
- [ ] Package as a Progressive Web App (PWA) for mobile access.
