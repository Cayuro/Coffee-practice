CREATE TABLE IF NOT EXISTS users (
    email VARCHAR(180) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    password_hash VARCHAR(255),
    auth_provider VARCHAR(32) NOT NULL DEFAULT 'LOCAL',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reservations (
    id VARCHAR(32) PRIMARY KEY,
    customer_name VARCHAR(120) NOT NULL,
    customer_email VARCHAR(180) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
    item VARCHAR(160) NOT NULL,
    visit_date VARCHAR(32) NOT NULL,
    quantity INT NOT NULL CHECK (quantity BETWEEN 1 AND 2),
    status VARCHAR(32) NOT NULL DEFAULT 'CONFIRMED',
    policy_version VARCHAR(16) NOT NULL DEFAULT '1.0',
    consent_accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reservations_email ON reservations(customer_email);

CREATE TABLE IF NOT EXISTS inquiries (
    reference_id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    phone VARCHAR(40),
    topic VARCHAR(160) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'RECEIVED',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    category VARCHAR(64) NOT NULL,
    price BIGINT,
    ref VARCHAR(64) NOT NULL,
    specs VARCHAR(240) NOT NULL,
    badge VARCHAR(64),
    image VARCHAR(255) NOT NULL,
    hover_image VARCHAR(255),
    description TEXT NOT NULL,
    available BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO products (id, name, category, price, ref, specs, badge, image, hover_image, description) VALUES
('collar-ouroboros', 'Collar Ouroboros 18K', 'Cadenas', NULL, 'PLU-OUR-18K', 'Oro Amarillo 18K • Fabricación a medida', 'Pieza de Autor', '/images/editorial/collar-3d.png', NULL, 'Dije escultórico de inspiración mitológica trabajado en oro de 18 kilates sobre cadena cubana.'),
('anillo-esmeraldas-dual', 'Anillo Esmeraldas Dual', 'Anillos', 6500000, 'ANIES-010', 'Oro 18K • Esmeraldas Colombianas • Talla 10', 'Esmeralda Natural', '/images/products/anillo-esmeraldas-dual.webp', '/images/products/anillo-esmeraldas-dual-hover.webp', 'Anillo abierto en oro 18K engastado con dos esmeraldas colombianas de corte esmeralda.'),
('cadena-cubana-18k', 'Cadena Cubana 18K', 'Cadenas', NULL, 'CADCU-18K', 'Oro Amarillo 18K • 45 cm – 60 cm', 'Clásico Plutón', '/images/editorial/cubana-roca.webp', NULL, 'Cadena tejido cubano elaborada en oro de 18 kilates certificado con cierre reforzado.'),
('topos-diamante-3mm', 'Topos Diamante 3mm', 'Aretes', 1900000, 'TOPDI00270', 'Oro 18K • Diamante Natural • 3mm', 'Diamante Natural', '/images/products/topos-diamante.webp', NULL, 'Topos con diamante natural engastados en oro 18K, un clásico atemporal.'),
('dije-zafiro-oval', 'Dije Zafiro Oval', 'Dijes', 1429000, 'DIJZA00160', 'Oro Amarillo 18K • Zafiro Azul Natural', 'Gema Natural', '/images/products/dije-zafiro.webp', NULL, 'Dije de zafiro azul en corte ovalado engastado en oro amarillo 18K.'),
('candongas-entorchadas', 'Candongas Entorchadas', 'Aretes', 990000, 'CANEN00103', 'Oro 18K • Acabado Entorchado • Gran Presencia', NULL, '/images/products/candongas-entorchadas.webp', '/images/products/candongas-entorchadas-hover.webp', 'Candongas entorchadas grandes elaboradas en oro 18K.'),
('pulsera-tenis-18k', 'Pulsera Tenis 18K', 'Pulsos', NULL, 'PULTEN-18K', 'Oro 18K • Engaste Continuo • Bajo Pedido', 'Alta Joyería', '/images/editorial/pulsera-tenis.webp', NULL, 'Brazalete tenis en oro 18K con línea continua de gemas y broche de doble seguridad.'),
('anillo-eslabon-gc', 'Anillo Eslabón GC', 'Anillos', NULL, 'ANIGC-18K', 'Oro Amarillo 18K • Diseño Geométrico', NULL, '/images/editorial/anillo-eslabon.webp', NULL, 'Anillo de inspiración eslabón en oro 18K pulido a mano en nuestro taller de Medellín.')
ON CONFLICT (id) DO NOTHING;
