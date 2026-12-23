package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.model.Product;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@Profile("!postgres")
public class InMemoryProductRepository implements ProductRepository {

    private static final List<Product> PRODUCTS = List.of(
            new Product(
                    "collar-ouroboros",
                    "Collar Ouroboros 18K",
                    "Cadenas",
                    null,
                    "PLU-OUR-18K",
                    "Oro Amarillo 18K • Fabricación a medida",
                    "Pieza de Autor",
                    "/images/editorial/collar-3d.png",
                    null,
                    "Dije escultórico de inspiración mitológica trabajado en oro de 18 kilates sobre cadena cubana."
            ),
            new Product(
                    "anillo-esmeraldas-dual",
                    "Anillo Esmeraldas Dual",
                    "Anillos",
                    6500000L,
                    "ANIES-010",
                    "Oro 18K • Esmeraldas Colombianas • Talla 10",
                    "Esmeralda Natural",
                    "/images/products/anillo-esmeraldas-dual.webp",
                    "/images/products/anillo-esmeraldas-dual-hover.webp",
                    "Anillo abierto en oro 18K engastado con dos esmeraldas colombianas de corte esmeralda."
            ),
            new Product(
                    "cadena-cubana-18k",
                    "Cadena Cubana 18K",
                    "Cadenas",
                    null,
                    "CADCU-18K",
                    "Oro Amarillo 18K • 45 cm – 60 cm",
                    "Clásico Plutón",
                    "/images/editorial/cubana-roca.webp",
                    null,
                    "Cadena tejido cubano elaborada en oro de 18 kilates certificado con cierre reforzado."
            ),
            new Product(
                    "topos-diamante-3mm",
                    "Topos Diamante 3mm",
                    "Aretes",
                    1900000L,
                    "TOPDI00270",
                    "Oro 18K • Diamante Natural • 3mm",
                    "Diamante Natural",
                    "/images/products/topos-diamante.webp",
                    null,
                    "Topos con diamante natural engastados en oro 18K, un clásico atemporal."
            ),
            new Product(
                    "dije-zafiro-oval",
                    "Dije Zafiro Oval",
                    "Dijes",
                    1429000L,
                    "DIJZA00160",
                    "Oro Amarillo 18K • Zafiro Azul Natural",
                    "Gema Natural",
                    "/images/products/dije-zafiro.webp",
                    null,
                    "Dije de zafiro azul en corte ovalado engastado en oro amarillo 18K."
            ),
            new Product(
                    "candongas-entorchadas",
                    "Candongas Entorchadas",
                    "Aretes",
                    990000L,
                    "CANEN00103",
                    "Oro 18K • Acabado Entorchado • Gran Presencia",
                    null,
                    "/images/products/candongas-entorchadas.webp",
                    "/images/products/candongas-entorchadas-hover.webp",
                    "Candongas entorchadas grandes elaboradas en oro 18K."
            ),
            new Product(
                    "pulsera-tenis-18k",
                    "Pulsera Tenis 18K",
                    "Pulsos",
                    null,
                    "PULTEN-18K",
                    "Oro 18K • Engaste Continuo • Bajo Pedido",
                    "Alta Joyería",
                    "/images/editorial/pulsera-tenis.webp",
                    null,
                    "Brazalete tenis en oro 18K con línea continua de gemas y broche de doble seguridad."
            ),
            new Product(
                    "anillo-eslabon-gc",
                    "Anillo Eslabón GC",
                    "Anillos",
                    null,
                    "ANIGC-18K",
                    "Oro Amarillo 18K • Diseño Geométrico",
                    null,
                    "/images/editorial/anillo-eslabon.webp",
                    null,
                    "Anillo de inspiración eslabón en oro 18K pulido a mano en nuestro taller de Medellín."
            )
    );

    @Override
    public List<Product> findAll() {
        return PRODUCTS;
    }

    @Override
    public Optional<Product> findById(String id) {
        return PRODUCTS.stream()
                .filter(p -> p.id().equalsIgnoreCase(id))
                .findFirst();
    }
}
